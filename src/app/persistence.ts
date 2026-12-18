import type {
  IntegrationDataFormat,
  OnSaveExternal,
  WorkflowBuilderEdge,
  WorkflowBuilderIntegration,
  WorkflowBuilderNode,
} from '@workflowbuilder/sdk';

import { santaDiagram } from '../diagram/santa-diagram';
import { NODE_KIND } from '../nodes/node-kinds';

/*
 * Every GitHub Pages project of one account shares an origin, and so a
 * localStorage. The SDK's own localStorage strategy uses a fixed key, so the
 * app saves through the `props` strategy under a key of its own. Bump the
 * version when the built-in diagram changes, so visitors get the new story
 * instead of an old saved copy.
 */
const STORAGE_KEY = 'santa-year-end-review/diagram/v1';

type Saved = Pick<IntegrationDataFormat, 'nodes' | 'edges'>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNode(value: unknown): value is WorkflowBuilderNode {
  if (!isRecord(value) || typeof value['id'] !== 'string') return false;
  const position = value['position'];
  const data = value['data'];
  return (
    isRecord(position) &&
    typeof position['x'] === 'number' &&
    typeof position['y'] === 'number' &&
    isRecord(data) &&
    isRecord(data['properties'])
  );
}

function isEdge(value: unknown): value is WorkflowBuilderEdge {
  return (
    isRecord(value) &&
    typeof value['id'] === 'string' &&
    typeof value['source'] === 'string' &&
    typeof value['target'] === 'string'
  );
}

function isListOf<T>(value: unknown, isItem: (item: unknown) => item is T): value is T[] {
  return Array.isArray(value) && value.every(isItem);
}

/**
 * Reads a saved diagram, or null when there is none or it does not have the
 * shape the app draws (hand-edited, truncated, or from an older version).
 */
export function parseSaved(raw: string | null): Saved | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    const { nodes, edges } = parsed;
    if (!isListOf(nodes, isNode) || nodes.length === 0 || !isListOf(edges, isEdge)) return null;
    return { nodes, edges };
  } catch {
    return null;
  }
}

function readSaved(): Saved | null {
  try {
    return parseSaved(localStorage.getItem(STORAGE_KEY));
  } catch {
    // Storage blocked (privacy settings): start from the built-in story.
    return null;
  }
}

/** Stage panels are decoration; make sure a saved copy keeps them that way. */
function keepSectionsInert(nodes: WorkflowBuilderNode[]): WorkflowBuilderNode[] {
  return nodes.map((node) =>
    node.type === NODE_KIND.section
      ? {
          ...node,
          zIndex: -1,
          selectable: false,
          draggable: false,
          connectable: false,
          deletable: false,
          focusable: false,
        }
      : node,
  );
}

const saved = readSaved();

/** Read once at startup: the SDK wants stable references. */
export const initialNodes: WorkflowBuilderNode[] = keepSectionsInert(saved?.nodes ?? santaDiagram.diagram.nodes);
export const initialEdges: WorkflowBuilderEdge[] = saved?.edges ?? santaDiagram.diagram.edges;

const onDataSave: OnSaveExternal = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return Promise.resolve('success');
  } catch {
    return Promise.resolve('error');
  }
};

export const integration: WorkflowBuilderIntegration = { strategy: 'props', onDataSave };

/** Forget the visitor's edits, so the next load starts from the built-in story. */
export function clearSavedDiagram() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage blocked: there is nothing saved to forget.
  }
}
