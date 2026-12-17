import type { PaletteItemOrGroup } from '@workflowbuilder/sdk';

import { decisionNode } from './definitions/decision';
import { endNode } from './definitions/end';
import { outcomeNode } from './definitions/outcome';
import { startNode } from './definitions/start';
import { taskNode } from './definitions/task';

/** The "Workshop Toolbox": node types users can drag onto the canvas. Module scope keeps it stable. */
export const paletteItems: PaletteItemOrGroup[] = [
  {
    label: 'Story beats',
    isOpen: true,
    groupItems: [startNode, decisionNode, outcomeNode, taskNode, endNode],
  },
];
