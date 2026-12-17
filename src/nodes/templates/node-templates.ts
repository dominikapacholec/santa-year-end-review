import type { WorkflowBuilderNodeTemplates } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { DecisionNodeTemplate } from './decision-node';
import { EndNodeTemplate } from './end-node';
import { OutcomeNodeTemplate } from './outcome-node';
import { SectionNodeTemplate } from './section-node';
import { StartNodeTemplate } from './start-node';
import { TaskNodeTemplate } from './task-node';
import { withPaletteCard } from './palette-card';

/** Keyed by node type. Module scope keeps the reference stable, as the SDK requires. */
export const nodeTemplates = {
  [NODE_KIND.start]: withPaletteCard(StartNodeTemplate, 'start'),
  [NODE_KIND.decision]: withPaletteCard(DecisionNodeTemplate, 'decision'),
  [NODE_KIND.task]: withPaletteCard(TaskNodeTemplate, 'task'),
  [NODE_KIND.outcome]: withPaletteCard(OutcomeNodeTemplate, 'outcome'),
  [NODE_KIND.end]: withPaletteCard(EndNodeTemplate, 'end'),
  [NODE_KIND.section]: SectionNodeTemplate,
} satisfies WorkflowBuilderNodeTemplates;
