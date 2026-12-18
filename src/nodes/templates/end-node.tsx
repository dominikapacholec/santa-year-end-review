import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import { memo } from 'react';

import styles from './nodes.module.css';

import type { XmasProperties } from '../node-kinds';
import { NodeShell } from './node-shell';

export const EndNodeTemplate = defineNodeTemplate<XmasProperties>(
  memo(
    ({
      id,
      icon,
      label,
      description = '',
      data,
      selected,
      layoutDirection,
    }: WorkflowBuilderNodeTemplateProps<XmasProperties>) => {
      const { headline, shout, statusText } = data?.properties ?? {};
      const paragraphs = description.split(/\n{2,}/).filter(Boolean);

      return (
        <NodeShell
          id={id}
          className={styles['end']}
          selected={selected}
          layoutDirection={layoutDirection}
          hasSource={false}
        >
          <span className={styles['end-star']} aria-hidden>
            <Icon name={icon} size="inherit" />
          </span>
          <span className={styles['kicker']}>Final node</span>
          <p className={styles['end-title']}>{label}</p>
          <div className={styles['end-rule']} aria-hidden />
          {headline && <p className={styles['end-headline']}>{headline}</p>}
          {shout && <p className={styles['end-shout']}>{shout}</p>}
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles['end-message']}>
              {paragraph}
            </p>
          ))}
          {statusText && (
            <p className={styles['end-status']}>
              <span className={styles['end-status-dot']} aria-hidden />
              Status: {statusText}
            </p>
          )}
        </NodeShell>
      );
    },
  ),
);
