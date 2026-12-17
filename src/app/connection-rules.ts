import type { WorkflowBuilderIsValidConnection } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../nodes/node-kinds';

/**
 * Nothing flows into the kick-off, nothing leaves the finale, stage
 * backgrounds never take part, and a node never connects to itself.
 */
export const isValidConnection: WorkflowBuilderIsValidConnection = ({ sourceNode, targetNode }) => {
  if (sourceNode.id === targetNode.id) return false;
  if (targetNode.data.isStartNode || targetNode.type === NODE_KIND.start) return false;
  if (sourceNode.type === NODE_KIND.end) return false;
  if (sourceNode.type === NODE_KIND.section || targetNode.type === NODE_KIND.section) return false;
  return true;
};
