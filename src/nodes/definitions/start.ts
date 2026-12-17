import type { NodeSchema, PaletteItem, UISchema } from '@workflowbuilder/sdk';

import { NODE_KIND } from '../node-kinds';
import { descriptionField, giftTag, labelField } from './form-parts';

const schema = {
  type: 'object',
  required: ['label'],
  properties: { label: labelField, description: descriptionField },
} satisfies NodeSchema;

const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    giftTag<typeof schema>([
      { key: 'label', label: 'Title', control: 'Text' },
      { key: 'description', label: 'Description', control: 'TextArea' },
    ]),
  ],
};

export const startNode: PaletteItem<typeof schema> = {
  type: NODE_KIND.start,
  label: 'Kick-off',
  description: 'Where the story begins',
  icon: 'BellRinging',
  accent: 'red',
  isStartNode: true,
  schema,
  uischema,
  defaultPropertiesData: {
    label: 'A new year is coming to an end!',
    description: 'Time to look back before the holidays begin.',
  },
};
