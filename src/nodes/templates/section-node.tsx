import { Icon, defineNodeTemplate } from '@workflowbuilder/sdk';
import type { IconType, WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import clsx from 'clsx';
import { memo } from 'react';

import styles from './section-node.module.css';

import type { XmasProperties } from '../node-kinds';

export type SectionLane = { title: string; icon: IconType; offsetX: number; offsetY: number };

export type SectionProperties = XmasProperties & {
  index?: number;
  width?: number;
  height?: number;
  lanes?: SectionLane[];
};

/**
 * Background panel of one stage. Not selectable, draggable or connectable,
 * and transparent to the pointer, so the canvas pans straight through it.
 */
export const SectionNodeTemplate = defineNodeTemplate<SectionProperties>(
  memo(({ icon, label, description, data }: WorkflowBuilderNodeTemplateProps<SectionProperties>) => {
    const { stage = 'review', index = 1, width = 800, height = 600, lanes = [] } = data?.properties ?? {};

    return (
      <div className={clsx(styles['section'], styles[`stage-${stage}`])} style={{ width, height }}>
        <header className={styles['header']}>
          <span className={styles['index']}>{String(index).padStart(2, '0')}</span>
          <div>
            <p className={styles['title']}>
              <span className={styles['title-icon']}>
                <Icon name={icon} size="inherit" />
              </span>
              {label}
            </p>
            {description && <p className={styles['subtitle']}>{description}</p>}
          </div>
        </header>
        {lanes.map((lane) => (
          <span key={lane.title} className={styles['lane']} style={{ left: lane.offsetX, top: lane.offsetY }}>
            <Icon name={lane.icon} size="inherit" />
            {lane.title}
          </span>
        ))}
      </div>
    );
  }),
);
