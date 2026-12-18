import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import { memo } from 'react';

import styles from './nodes.module.css';

import type { XmasProperties } from '../node-kinds';
import { NodeShell } from './node-shell';

export const StartNodeTemplate = defineNodeTemplate<XmasProperties>(
  memo(
    ({ id, icon, label, description, selected, layoutDirection }: WorkflowBuilderNodeTemplateProps<XmasProperties>) => (
      <NodeShell
        id={id}
        className={styles['start']}
        selected={selected}
        layoutDirection={layoutDirection}
        hasTarget={false}
      >
        <span className={styles['start-bell']}>
          <Icon name={icon} size="inherit" />
        </span>
        <div className={styles['body']}>
          <span className={styles['kicker']}>Start</span>
          <p className={styles['title']}>{label}</p>
          {description && <p className={styles['description']}>{description}</p>}
        </div>
      </NodeShell>
    ),
  ),
);
