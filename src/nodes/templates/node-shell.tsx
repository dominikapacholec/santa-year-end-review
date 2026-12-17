import { getHandleId } from '@workflowbuilder/sdk';
import type { LayoutDirection } from '@workflowbuilder/sdk';
import { Handle, Position } from '@xyflow/react';
import clsx from 'clsx';
import type { CSSProperties, ReactNode } from 'react';

import styles from './node-shell.module.css';

type NodeShellProps = {
  className?: string;
  style?: CSSProperties;
  selected?: boolean;
  layoutDirection?: LayoutDirection;
  /** Start nodes take no incoming edge, the finale has no outgoing one. */
  hasTarget?: boolean;
  hasSource?: boolean;
  children: ReactNode;
};

const TARGET_ID = getHandleId({ handleType: 'target' });
const SOURCE_ID = getHandleId({ handleType: 'source' });

/** Shared frame for every festive node: ports, selection ring, hover lift. */
export function NodeShell({
  className,
  style,
  selected = false,
  layoutDirection = 'RIGHT',
  hasTarget = true,
  hasSource = true,
  children,
}: NodeShellProps) {
  const isHorizontal = layoutDirection === 'RIGHT';

  return (
    <div className={clsx(styles['shell'], selected && styles['selected'], className)} style={style}>
      {children}
      {hasTarget && (
        <Handle
          id={TARGET_ID}
          type="target"
          position={isHorizontal ? Position.Left : Position.Top}
          className={styles['handle']}
        />
      )}
      {hasSource && (
        <Handle
          id={SOURCE_ID}
          type="source"
          position={isHorizontal ? Position.Right : Position.Bottom}
          className={styles['handle']}
        />
      )}
    </div>
  );
}
