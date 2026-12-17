import type { WorkflowBuilderEdgeTemplates } from '@workflowbuilder/sdk';

import { AnswerEdge } from './answer-edge';

/**
 * Overrides the built-in `labelEdge` on purpose: the SDK gives every edge a
 * user draws that type, and they should look like the rest of the diagram.
 * (In development the SDK logs a one-line warning about the override.)
 */
export const edgeTemplates = {
  labelEdge: AnswerEdge,
} satisfies WorkflowBuilderEdgeTemplates;
