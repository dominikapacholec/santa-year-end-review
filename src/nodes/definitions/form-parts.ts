import type { NodeSchema, UISchemaElement } from '@workflowbuilder/sdk';

import { stageOptions, toneOptions } from '../node-kinds';

export const labelField = { type: 'string', minLength: 1 } as const;
export const descriptionField = { type: 'string' } as const;
export const stageField = { type: 'string', options: stageOptions } as const;
export const toneField = { type: 'string', options: toneOptions } as const;

type GiftTagField<T extends NodeSchema> = {
  key: keyof T['properties'] & string;
  label: string;
  control: 'Text' | 'TextArea' | 'Select';
};

/** Builds the "Gift tag" accordion shown in the properties panel. */
export function giftTag<T extends NodeSchema>(fields: Array<GiftTagField<T>>): UISchemaElement {
  return {
    type: 'Accordion',
    label: 'Gift tag',
    elements: fields.map(({ key, label, control }) => ({
      type: control,
      // Same JSON pointer getScope('properties.<key>') builds.
      scope: `#/properties/${key}`,
      label,
    })),
  } as UISchemaElement;
}
