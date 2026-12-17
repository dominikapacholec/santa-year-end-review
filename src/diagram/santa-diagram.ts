import type { DiagramModel, TemplateModel } from '@workflowbuilder/sdk';

import { merge } from './builder';
import { stage1 } from './stage-1-review';
import { stage2 } from './stage-2-chaos';
import { stage3 } from './stage-3-verdict';

export const DIAGRAM_NAME = "Santa's Great Year-End Review";

const { nodes, edges } = merge(stage1, stage2, stage3);

// Stage panels first, so they paint underneath everything else.
const sorted = [...nodes].sort((a, b) => Number(b.type === 'xmas-section') - Number(a.type === 'xmas-section'));

export const santaDiagram: DiagramModel = {
  name: DIAGRAM_NAME,
  layoutDirection: 'RIGHT',
  diagram: {
    nodes: sorted,
    edges,
    viewport: { x: 0, y: 0, zoom: 0.25 },
  },
};

export const santaTemplate: TemplateModel = {
  id: 1,
  name: DIAGRAM_NAME,
  icon: 'Gift',
  value: santaDiagram,
};

/** Module scope keeps the reference stable, as the SDK requires. */
export const diagramTemplates: TemplateModel[] = [santaTemplate];
