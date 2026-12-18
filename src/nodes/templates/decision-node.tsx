import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import clsx from 'clsx';
import { memo } from 'react';

import styles from './nodes.module.css';

import { STAGES, type XmasProperties } from '../node-kinds';
import { NodeShell } from './node-shell';

export const DecisionNodeTemplate = defineNodeTemplate<XmasProperties>(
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
      const stage = data?.properties.stage;

      return (
        <NodeShell
          id={id}
          className={clsx(styles['decision'], stage && styles[`stage-${stage}`])}
          selected={selected}
          layoutDirection={layoutDirection}
        >
          <span className={styles['diamond']} aria-hidden>
            <span className={styles['diamond-icon']}>
              <Icon name={icon} size="inherit" />
            </span>
          </span>
          <div className={styles['body']}>
            <span className={styles['kicker']}>Big question{stage ? ` · ${STAGES[stage].short}` : ''}</span>
            <p className={styles['title']}>{label}</p>
            {description && <p className={styles['description']}>{description}</p>}
          </div>
        </NodeShell>
      );
    },
  ),
);
