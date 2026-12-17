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
      { key: 'label', label: 'Question', control: 'TextArea' },
      { key: 'description', label: 'Fine print', control: 'TextArea' },
      { key: 'stage', label: 'Stage', control: 'Select' },
    ]),
  ],
};

export const decisionNode: PaletteItem<typeof schema> = {
  type: NODE_KIND.decision,
  label: 'Big Question',
  description: 'A decision with 2–3 answers',
  icon: 'Question',
  accent: 'gold',
  schema,
  uischema,
  defaultPropertiesData: {
    label: 'Is this a good idea?',
    description: '',
    stage: 'chaos',
  },
};
