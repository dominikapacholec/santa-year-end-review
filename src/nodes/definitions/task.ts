import type { NodeSchema, PaletteItem, UISchema } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { descriptionField, giftTag, labelField, stageField } from './form-parts';

const schema = {
  type: 'object',
  required: ['label'],
  properties: { label: labelField, description: descriptionField, stage: stageField },
} satisfies NodeSchema;

const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    giftTag<typeof schema>([
      { key: 'label', label: 'Task', control: 'TextArea' },
      { key: 'description', label: 'Details', control: 'TextArea' },
      { key: 'stage', label: 'Stage', control: 'Select' },
    ]),
  ],
};

export const taskNode: PaletteItem<typeof schema> = {
  type: NODE_KIND.task,
  label: 'Elf Task',
  description: 'Something that needs doing',
  icon: 'ClipboardText',
  accent: 'green',
  schema,
  uischema,
  defaultPropertiesData: {
    label: 'Untangle the fairy lights',
    description: '',
    stage: 'chaos',
  },
};
