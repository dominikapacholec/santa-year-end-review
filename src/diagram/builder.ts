import type { IconType, WorkflowBuilderEdge, WorkflowBuilderNode } from '@workflowbuilder/sdk';

import { NODE_KIND, type Stage, type Tone, type XmasProperties } from '../nodes/node-kinds';
import type { SectionLane } from '../nodes/templates/section-node';

/*
 * Small declarative helpers for authoring the diagram. Positions are given
 * as a left x and a vertical *centre*, so nodes of different heights line up
 * on one axis and straight edges stay straight.
 */

type CardKind = 'start' | 'decision' | 'task' | 'outcome' | 'end';

/** Rendered widths come from the templates' CSS; heights are the usual rendered heights. */
export const CARD: Record<CardKind, { width: number; height: number }> = {
  start: { width: 280, height: 136 },
  decision: { width: 290, height: 136 },
  task: { width: 290, height: 116 },
  outcome: { width: 230, height: 56 },
  end: { width: 360, height: 460 },
};

/** Horizontal gap after a card, before the next one. Decisions leave room for the answer chips. */
export const GAP_AFTER: Record<CardKind, number> = {
  start: 90,
  decision: 130,
  task: 80,
  outcome: 90,
  end: 0,
};

export type Diagram = { nodes: WorkflowBuilderNode[]; edges: WorkflowBuilderEdge[] };

type CardSpec = {
  id: string;
  x: number;
  cy: number;
  icon: IconType;
  properties: XmasProperties;
};

export function card(kind: CardKind, { id, x, cy, icon, properties }: CardSpec): WorkflowBuilderNode {
  const type = NODE_KIND[kind];
  return {
    id,
    type,
    position: { x, y: Math.round(cy - CARD[kind].height / 2) },
    data: {
      type,
      icon,
      properties,
      ...(kind === 'start' ? { isStartNode: true } : {}),
    },
  };
}

export function link(source: string, target: string, label?: string): WorkflowBuilderEdge {
  return {
    id: `${source}->${target}`,
    source,
    sourceHandle: 'source',
    target,
    targetHandle: 'target',
    type: 'labelEdge',
    data: label ? { label } : {},
  };
}

export type Answer = {
  /** Edge label: the answer itself ("Yes", "Lost count"). */
  answer: string;
  /** The verdict sticker it leads to. */
  verdict: string;
  tone: Tone;
  icon: IconType;
  /** Where this verdict goes next; defaults to the decision's `next`. */
  next?: string;
};

type DecisionSpec = {
  id: string;
  x: number;
  cy: number;
  icon: IconType;
  stage: Stage;
  label: string;
  description?: string;
  lane?: string;
  answers: Answer[];
  /** Where the verdicts converge. */
  next: string;
};

/** Vertical distance between stacked verdicts. */
const VERDICT_PITCH: Record<number, number> = { 2: 92, 3: 88 };

/**
 * A question with its 2–3 answers: the decision card, one verdict sticker
 * per answer stacked in the next column, the labelled edges into them and
 * the edges from each verdict to wherever the story continues.
 */
export function decision(spec: DecisionSpec): Diagram {
  const { id, x, cy, icon, stage, label, description = '', lane, answers, next } = spec;
  const pitch = VERDICT_PITCH[answers.length] ?? 88;
  const verdictX = x + CARD.decision.width + GAP_AFTER.decision;
  const top = cy - (pitch * (answers.length - 1)) / 2;

  const nodes = [card('decision', { id, x, cy, icon, properties: { label, description, stage, lane } })];
  const edges: WorkflowBuilderEdge[] = [];

  answers.forEach((answer, index) => {
    const verdictId = `${id}-${slug(answer.answer)}`;
    nodes.push(
      card('outcome', {
        id: verdictId,
        x: verdictX,
        cy: top + index * pitch,
        icon: answer.icon,
        properties: { label: answer.verdict, description: '', stage, tone: answer.tone, lane },
      }),
    );
    edges.push(link(id, verdictId, answer.answer), link(verdictId, answer.next ?? next));
  });

  return { nodes, edges };
}

/** Left x of the column after a card of `kind` placed at `x`. */
export function after(kind: CardKind, x: number): number {
  return x + CARD[kind].width + GAP_AFTER[kind];
}

/** Right edge of a decision's verdict column. */
export function verdictsEnd(decisionX: number): number {
  return after('decision', decisionX) + CARD.outcome.width;
}

type SectionSpec = {
  id: string;
  stage: Stage;
  index: number;
  icon: IconType;
  label: string;
  description: string;
  x: number;
  y: number;
  width: number;
  height: number;
  lanes?: SectionLane[];
};

/** A stage background. Sits behind everything and never takes part in the flow. */
export function section({ id, stage, index, icon, label, description, x, y, width, height, lanes = [] }: SectionSpec) {
  const type = NODE_KIND.section;
  const node: WorkflowBuilderNode = {
    id,
    type,
    position: { x, y },
    zIndex: -1,
    selectable: false,
    draggable: false,
    connectable: false,
    deletable: false,
    focusable: false,
    data: {
      type,
      icon,
      properties: { label, description, stage, index, width, height, lanes },
    },
  };
  return node;
}

export function merge(...parts: Array<Diagram | WorkflowBuilderNode | WorkflowBuilderEdge>): Diagram {
  const result: Diagram = { nodes: [], edges: [] };
  for (const part of parts) {
    if ('nodes' in part) {
      result.nodes.push(...part.nodes);
      result.edges.push(...part.edges);
    } else if ('source' in part) {
      result.edges.push(part);
    } else {
      result.nodes.push(part);
    }
  }
  return result;
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
