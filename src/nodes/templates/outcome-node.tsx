import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import clsx from 'clsx';
import { memo } from 'react';

import styles from './nodes.module.css';

import type { XmasProperties } from '../node-kinds';
import { NodeShell } from './node-shell';

export const OutcomeNodeTemplate = defineNodeTemplate<XmasProperties>(
  memo(({ id, icon, label, data, selected, layoutDirection }: WorkflowBuilderNodeTemplateProps<XmasProperties>) => {
    const tone = data?.properties.tone ?? 'meh';

    return (
      <NodeShell
        id={id}
        className={clsx(styles['outcome'], styles[`tone-${tone}`])}
        selected={selected}
        layoutDirection={layoutDirection}
      >
        <span className={styles['outcome-icon']}>
          <Icon name={icon} size="inherit" />
        </span>
        <p className={styles['outcome-text']}>{label}</p>
      </NodeShell>
    );
  }),
);
