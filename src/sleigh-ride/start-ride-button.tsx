import { Icon } from '@workflowbuilder/sdk';

import styles from './start-ride-button.module.css';

import { useRideStore } from './ride-store';
import { useSleighRide } from './use-sleigh-ride';

/** Header call to action: take the guided ride through the story. */
export function StartRideButton() {
  const active = useRideStore((state) => state.active);
  const { start, stop } = useSleighRide();

  return (
    <button type="button" className={styles['button']} onClick={active ? stop : start} aria-pressed={active}>
      <Icon name={active ? 'FlagCheckered' : 'Sparkle'} size="inherit" />
      {active ? 'Leave the sleigh' : 'Take the sleigh ride'}
    </button>
  );
}
