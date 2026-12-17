import { useFitView } from '@workflowbuilder/sdk';

import styles from './app-header.module.css';

import { StartRideButton } from '../../sleigh-ride/start-ride-button';
import { ResetButton } from '../reset-button/reset-button';
import { Snowfall } from '../snowfall/snowfall';
import { StageNav } from '../stage-nav/stage-nav';
import { Emblem } from './emblem';

/** Festive app header. Lives inside <WorkflowBuilder.Root>, so it can drive the canvas. */
export function AppHeader() {
  const fitView = useFitView();

  return (
    <header className={styles['header']}>
      <Snowfall flakes={42} />
      <div className={styles['brand']}>
        <Emblem className={styles['emblem']} />
        <div className={styles['titles']}>
          <span className={styles['kicker']}>Christmas Survival Edition</span>
          <h1 className={styles['title']}>Santa&rsquo;s Great Year-End Review</h1>
          <p className={styles['subtitle']}>Annual performance review meets Christmas chaos.</p>
        </div>
      </div>

      <StageNav />

      <div className={styles['actions']}>
        <button type="button" className={styles['ghost']} onClick={fitView}>
          Fit view
        </button>
        <ResetButton className={styles['ghost']} />
        <StartRideButton />
      </div>
    </header>
  );
}
