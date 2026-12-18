import type { WorkflowBuilderEdge, WorkflowBuilderNode } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../nodes/node-kinds';

export type IntegrityProblem = { nodeId?: string; edgeId?: string; message: string };

/**
 * Checks that a workflow tells a complete story: one start, every node
 * reachable from it, every node able to reach a finale, no dangling edges,
 * and decisions that offer 2–3 labelled answers. Stage panels are ignored.
 */
export function checkIntegrity(allNodes: WorkflowBuilderNode[], edges: WorkflowBuilderEdge[]): IntegrityProblem[] {
  const problems: IntegrityProblem[] = [];
  const nodes = allNodes.filter((node) => node.type !== NODE_KIND.section);
  const ids = new Set(nodes.map((node) => node.id));
  const outgoing = new Map<string, WorkflowBuilderEdge[]>();
  const incoming = new Map<string, WorkflowBuilderEdge[]>();

  for (const edge of edges) {
    if (!ids.has(edge.source) || !ids.has(edge.target)) {
      problems.push({ edgeId: edge.id, message: `Edge ${edge.id} points at a node that does not exist` });
      continue;
    }
    outgoing.set(edge.source, [...(outgoing.get(edge.source) ?? []), edge]);
    incoming.set(edge.target, [...(incoming.get(edge.target) ?? []), edge]);
  }

  const starts = nodes.filter((node) => node.type === NODE_KIND.start);
  const ends = nodes.filter((node) => node.type === NODE_KIND.end);
  if (starts.length !== 1) problems.push({ message: `Expected exactly one start, found ${starts.length}` });
  if (ends.length === 0) problems.push({ message: 'There is no finale' });

  const reachable = walk(
    starts.map((node) => node.id),
    (id) => (outgoing.get(id) ?? []).map((edge) => edge.target),
  );
  const canFinish = walk(
    ends.map((node) => node.id),
    (id) => (incoming.get(id) ?? []).map((edge) => edge.source),
  );

  for (const node of nodes) {
    const label = String(node.data.properties.label ?? node.id);
    const out = outgoing.get(node.id) ?? [];

    if (!reachable.has(node.id))
      problems.push({ nodeId: node.id, message: `"${label}" cannot be reached from the start` });
    if (!canFinish.has(node.id)) problems.push({ nodeId: node.id, message: `"${label}" never reaches the finale` });

    if (node.type === NODE_KIND.end && out.length > 0) {
      problems.push({ nodeId: node.id, message: `The finale "${label}" should not lead anywhere` });
    }
    if (node.type === NODE_KIND.decision) {
      if (out.length < 2 || out.length > 3) {
        problems.push({ nodeId: node.id, message: `"${label}" should offer 2–3 answers, has ${out.length}` });
      }
      if (out.some((edge) => !edge.data?.label)) {
        problems.push({ nodeId: node.id, message: `Every answer of "${label}" needs a label` });
      }
    }
  }

  return problems;
}

function walk(from: string[], next: (id: string) => string[]): Set<string> {
  const seen = new Set<string>(from);
  const queue = [...from];
  while (queue.length > 0) {
    const id = queue.shift()!;
    for (const neighbour of next(id)) {
      if (!seen.has(neighbour)) {
        seen.add(neighbour);
        queue.push(neighbour);
      }
    }
  }
  return seen;
}
