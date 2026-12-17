import { EDGE_CURVE_RADIUS, EDGE_OFFSET, OptionalEdgePath, useLabelEdgeHover } from '@workflowbuilder/sdk';
import type { WorkflowBuilderEdge } from '@workflowbuilder/sdk';
import { EdgeLabelRenderer, type EdgeProps, Position, getSmoothStepPath } from '@xyflow/react';
import clsx from 'clsx';

import styles from './answer-edge.module.css';

/** Gap between the answer chip and the node it leads to. */
const LABEL_GAP = 14;

/**
 * Every edge in the app. A decision's answer ("YES", "Lost count") sits as a
 * chip right in front of the verdict it leads to, so stacked branches stay
 * readable; edges without a label are plain garlands.
 *
 * Registered under the SDK's `labelEdge` key so edges users draw get it too.
 */
export function AnswerEdge({
  id,
  source,
  target,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  sourceHandleId,
  data,
  selected,
}: EdgeProps<WorkflowBuilderEdge>) {
  const { hovered, onMouseEnter, onMouseLeave } = useLabelEdgeHover({ id });

  const [path] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: EDGE_CURVE_RADIUS,
    offset: EDGE_OFFSET,
  });

  const label = data?.label;
  const fromLeft = targetPosition === Position.Left;
  const transform = fromLeft
    ? `translate(-100%, -50%) translate(${targetX - LABEL_GAP}px, ${targetY}px)`
    : `translate(-50%, -100%) translate(${targetX}px, ${targetY - LABEL_GAP}px)`;

  return (
    <>
      <OptionalEdgePath
        edgeId={id}
        source={source}
        target={target}
        sourceHandle={sourceHandleId}
        path={path}
        state={selected ? 'selected' : 'default'}
        hovered={hovered}
      />
      {label && (
        <EdgeLabelRenderer>
          <span
            className={clsx('nodrag', 'nopan', styles['chip'], (hovered || selected) && styles['active'])}
            style={{ transform }}
            data-edge-label-id={id}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            {label}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
