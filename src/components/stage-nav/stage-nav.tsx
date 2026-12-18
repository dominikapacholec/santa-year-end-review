import { useFitView } from '@workflowbuilder/sdk';
import { useReactFlow } from '@xyflow/react';
import clsx from 'clsx';

import styles from './stage-nav.module.css';

import { cameraDuration } from '../../app/motion';
import { STAGES, type Stage } from '../../nodes/node-kinds';

const SECTION_ID: Record<Stage, string> = {
  review: 'section-review',
  chaos: 'section-chaos',
  verdict: 'section-verdict',
};

/** Room kept clear for the editor's floating header and side panels. */
const PADDING = { top: '96px', bottom: '24px', left: '40px', right: '40px' } as const;

/** Jump between the three stages, or back to the whole story. */
export function StageNav() {
  const { fitView } = useReactFlow();
  const fitAll = useFitView();

  const goTo = (stage: Stage) => {
    void fitView({ nodes: [{ id: SECTION_ID[stage] }], padding: PADDING, duration: cameraDuration(700) });
  };

  return (
    <nav className={styles['nav']} aria-label="Jump to a stage">
      {(Object.keys(STAGES) as Stage[]).map((stage, index) => (
        <button
          key={stage}
          type="button"
          className={styles['chip']}
          data-stage={stage}
          title={`Stage ${index + 1}: ${STAGES[stage].title}`}
          onClick={() => goTo(stage)}
        >
          {/* The accessible name ("Stage 1 Review") contains the visible text, even when the label is hidden on narrow screens. */}
          <span className={styles['number']}>
            <span className="visually-hidden">Stage </span>
            {index + 1}
          </span>
          <span className={styles['label']}>{STAGES[stage].nav}</span>
        </button>
      ))}
      <button type="button" className={clsx(styles['chip'], styles['all'])} onClick={fitAll}>
        Whole story
      </button>
    </nav>
  );
}
