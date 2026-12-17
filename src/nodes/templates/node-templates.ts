import type { WorkflowBuilderNodeTemplates } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { DecisionNodeTemplate } from './decision-node';
import { EndNodeTemplate } from './end-node';
import { OutcomeNodeTemplate } from './outcome-node';
import { SectionNodeTemplate } from './section-node';
import { StartNodeTemplate } from './start-node';
import { TaskNodeTemplate } from './task-node';

/** Keyed by node type. Module scope keeps the reference stable, as the SDK requires. */
export const nodeTemplates = {
  [NODE_KIND.start]: StartNodeTemplate,
  [NODE_KIND.decision]: DecisionNodeTemplate,
  [NODE_KIND.task]: TaskNodeTemplate,
  [NODE_KIND.outcome]: OutcomeNodeTemplate,
  [NODE_KIND.end]: EndNodeTemplate,
  [NODE_KIND.section]: SectionNodeTemplate,
} satisfies WorkflowBuilderNodeTemplates;
