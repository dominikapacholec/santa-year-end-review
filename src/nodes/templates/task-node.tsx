import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import { memo } from 'react';

import styles from './nodes.module.css';

import type { XmasProperties } from '../node-kinds';
import { NodeShell } from './node-shell';

export const TaskNodeTemplate = defineNodeTemplate<XmasProperties>(
  memo(
    ({
      id,
      icon,
      label,
      description,
      data,
      selected,
      layoutDirection,
    }: WorkflowBuilderNodeTemplateProps<XmasProperties>) => {
      const lane = data?.properties.lane;

      return (
        <NodeShell id={id} className={styles['task']} selected={selected} layoutDirection={layoutDirection}>
          <span className={styles['task-icon']}>
            <Icon name={icon} size="inherit" />
          </span>
          <div className={styles['body']}>
            <span className={styles['kicker']}>Elf task{lane ? ` · ${lane}` : ''}</span>
            <p className={styles['title']}>{label}</p>
            {description && <p className={styles['description']}>{description}</p>}
          </div>
        </NodeShell>
      );
    },
  ),
);
