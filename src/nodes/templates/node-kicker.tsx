import { Icon } from '@workflowbuilder/sdk';
import type { IconType } from '@workflowbuilder/sdk';
import type { ReactNode } from 'react';

import styles from './nodes.module.css';

/** The small-caps line above a node title ("Big question · Stage 2"). */
export function NodeKicker({ icon, children }: { icon?: IconType; children: ReactNode }) {
  return (
    <span className={styles['kicker']}>
      {icon && <Icon name={icon} size="inherit" />}
      {children}
    </span>
  );
}
