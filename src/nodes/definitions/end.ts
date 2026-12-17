import type { NodeSchema, PaletteItem, UISchema } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { descriptionField, giftTag, labelField } from './form-parts';

const schema = {
  type: 'object',
  required: ['label'],
  properties: {
    label: labelField,
    headline: { type: 'string' },
    shout: { type: 'string' },
    description: descriptionField,
    statusText: { type: 'string' },
  },
} satisfies NodeSchema;

const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    giftTag<typeof schema>([
      { key: 'label', label: 'Title', control: 'Text' },
      { key: 'headline', label: 'Headline', control: 'Text' },
      { key: 'shout', label: 'The big reminder', control: 'Text' },
      { key: 'description', label: 'Message', control: 'TextArea' },
      { key: 'statusText', label: 'Status', control: 'Text' },
    ]),
  ],
};

export const endNode: PaletteItem<typeof schema> = {
  type: NODE_KIND.end,
  label: 'Grand Finale',
  description: 'Every path ends here',
  icon: 'Star',
  accent: 'green',
  schema,
  uischema,
  defaultPropertiesData: {
    label: 'Christmas Mode Activated',
    headline: "You've done enough.",
    shout: 'SLOW DOWN.',
    description: 'Not everything needs to be perfect.',
    statusText: 'Year successfully completed.',
  },
};
