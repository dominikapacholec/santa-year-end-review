import { Icon } from '@workflowbuilder/sdk';

import styles from './start-ride-button.module.css';

import { useRideStore } from './ride-store';
import { useSleighRide } from './use-sleigh-ride';

/** Header call to action: take the guided ride through the story. */
export function StartRideButton() {
  const active = useRideStore((state) => state.active);
  const { start, stop } = useSleighRide();

  return (
    <button type="button" className={styles['button']} onClick={active ? stop : start} data-ride-toggle>
      <Icon name={active ? 'FlagCheckered' : 'Sparkle'} size="inherit" />
      {active ? (
        'Leave the sleigh'
      ) : (
        <span>
          <span className={styles['wide']}>Take the </span>sleigh ride
        </span>
      )}
    </button>
  );
}
