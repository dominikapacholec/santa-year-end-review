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

function readSaved(): IntegrationDataFormat | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as IntegrationDataFormat;
    return Array.isArray(parsed.nodes) && parsed.nodes.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

/** Stage panels are decoration; make sure a saved copy keeps them that way. */
function keepSectionsInert(nodes: WorkflowBuilderNode[]): WorkflowBuilderNode[] {
  return nodes.map((node) =>
    node.type === NODE_KIND.section
      ? { ...node, zIndex: -1, selectable: false, draggable: false, connectable: false, deletable: false, focusable: false }
      : node,
  );
}

const saved = readSaved();

/** Read once at startup: the SDK wants stable references. */
export const initialNodes: WorkflowBuilderNode[] = keepSectionsInert(saved?.nodes ?? santaDiagram.diagram.nodes);
export const initialEdges: WorkflowBuilderEdge[] = saved?.edges ?? santaDiagram.diagram.edges;

const onDataSave: OnSaveExternal = async (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return 'success';
  } catch {
    return 'error';
  }
};

export const integration: WorkflowBuilderIntegration = { strategy: 'props', onDataSave };

/** Forget the visitor's edits (used by "Reset layout"). */
export function clearSavedDiagram() {
  localStorage.removeItem(STORAGE_KEY);
}
