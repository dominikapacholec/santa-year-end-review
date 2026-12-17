import type { NodeSchema, PaletteItem, UISchema } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { descriptionField, giftTag, labelField, stageField, toneField } from './form-parts';

const schema = {
  type: 'object',
  required: ['label'],
  properties: { label: labelField, description: descriptionField, stage: stageField, tone: toneField },
} satisfies NodeSchema;

const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    giftTag<typeof schema>([
      { key: 'label', label: 'Verdict', control: 'TextArea' },
      { key: 'description', label: 'Footnote', control: 'TextArea' },
      { key: 'tone', label: 'Mood', control: 'Select' },
      { key: 'stage', label: 'Stage', control: 'Select' },
    ]),
  ],
};

export const outcomeNode: PaletteItem<typeof schema> = {
  type: NODE_KIND.outcome,
  label: 'Verdict',
  description: 'The punchline of an answer',
  icon: 'Sparkle',
  accent: 'gold',
  schema,
  uischema,
  defaultPropertiesData: {
    label: 'Ho ho hold on a second.',
    description: '',
    stage: 'chaos',
    tone: 'meh',
  },
};
