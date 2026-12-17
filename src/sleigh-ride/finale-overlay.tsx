import { Icon, useStore } from '@workflowbuilder/sdk';
import { useEffect, useRef, useState } from 'react';

import styles from './finale-overlay.module.css';

import { Snowfall } from '../components/snowfall/snowfall';
import { NODE_KIND, type XmasProperties } from '../nodes/node-kinds';
import { useRideStore } from './ride-store';
import { useSleighRide } from './use-sleigh-ride';

/**
 * The ending. Appears when the sleigh reaches a finale node and reads its
 * words from that node, so a visitor's edits show up here too.
 */
export function FinaleOverlay() {
  const arrival = useRideStore((state) => (state.active ? state.nodePath.length : 0));
  const currentId = useRideStore((state) => state.nodePath.at(-1));
  const finale = useStore((store) => store.nodes.find((node) => node.id === currentId && node.type === NODE_KIND.end));
  const [dismissedAt, setDismissedAt] = useState(0);
  const { start, stop } = useSleighRide();
  const primary = useRef<HTMLButtonElement>(null);

  const open = Boolean(finale) && dismissedAt !== arrival;

  useEffect(() => {
    if (!open) return;
    primary.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setDismissedAt(arrival);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, arrival]);

  if (!open || !finale) return null;

  const { label, headline, shout, description = '', statusText } = finale.data.properties as XmasProperties;
  const paragraphs = description.split(/\n{2,}/).filter(Boolean);

  return (
    <div className={styles['overlay']} role="dialog" aria-modal="true" aria-labelledby="finale-title">
      <Snowfall flakes={90} />
      <div className={styles['glow']} aria-hidden />

      <div className={styles['content']}>
        <span className={styles['star']} aria-hidden>
          <Icon name="Star" size="inherit" />
        </span>
        <p className={styles['kicker']} id="finale-title">
          {label}
        </p>
        {headline && <p className={styles['headline']}>{headline}</p>}
        {shout && <p className={styles['shout']}>{shout}</p>}
        <div className={styles['message']}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {statusText && (
          <p className={styles['status']}>
            <span className={styles['dot']} aria-hidden />
            Status: {statusText}
          </p>
        )}

        <div className={styles['actions']}>
          <button ref={primary} type="button" className={styles['primary']} onClick={start}>
            <Icon name="Cookie" size="inherit" /> Have another cookie (ride again)
          </button>
          <button type="button" className={styles['secondary']} onClick={stop}>
            Back to the workshop
          </button>
        </div>
      </div>

      <button type="button" className={styles['close']} onClick={() => setDismissedAt(arrival)} aria-label="Close">
        ×
      </button>
    </div>
  );
}
