import { Icon, useStore } from '@workflowbuilder/sdk';
import { useId, useLayoutEffect, useRef } from 'react';

import styles from './finale-overlay.module.css';

import { Snowfall } from '../components/snowfall/snowfall';
import { NODE_KIND, type XmasProperties } from '../nodes/node-kinds';
import { useRideStore } from './ride-store';
import { useSleighRide } from './use-sleigh-ride';

/**
 * Where focus goes when the finale closes and the control that opened it is
 * gone: the ride panel's title, or, once the ride is over, the header's ride button.
 */
const FOCUS_FALLBACKS = ['[data-ride-panel-title]', '[data-ride-toggle]'];

function restoreFocus(previous: HTMLElement | null) {
  const fallback = FOCUS_FALLBACKS.map((selector) => document.querySelector<HTMLElement>(selector)).find(Boolean);
  (previous?.isConnected ? previous : fallback)?.focus();
}

/**
 * The ending. Appears when the sleigh reaches a finale node and reads its
 * words from that node, so a visitor's edits show up here too.
 *
 * A native modal <dialog> keeps focus inside, makes the page behind it inert
 * and closes on Escape.
 */
export function FinaleOverlay() {
  const currentId = useRideStore((state) => (state.active ? state.nodePath.at(-1) : undefined));
  // Closing hides the finale only while the sleigh stays there: leave it
  // (Back, Ride again, a new ride) and the next arrival shows it again.
  const dismissed = useRideStore((state) => state.finaleDismissed);
  const dismissFinale = useRideStore((state) => state.dismissFinale);
  const finale = useStore((store) => store.nodes.find((node) => node.id === currentId && node.type === NODE_KIND.end));
  const { start, stop } = useSleighRide();
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const primary = useRef<HTMLButtonElement>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  /** Set while the app closes the dialog itself, to tell that apart from Escape. */
  const closingOnPurpose = useRef(false);

  const open = Boolean(finale) && !dismissed;

  // A layout effect, so the dialog never shows a frame without its content.
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      returnFocusTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      element.showModal();
      primary.current?.focus();
    } else if (!open && element.open) {
      closingOnPurpose.current = true;
      element.close();
      restoreFocus(returnFocusTo.current);
    }
  }, [open]);

  const onClose = () => {
    if (closingOnPurpose.current) {
      closingOnPurpose.current = false;
      return;
    }
    // The browser closed it (Escape): keep the ride's state in step.
    dismissFinale();
    restoreFocus(returnFocusTo.current);
  };

  const { label, headline, shout, description = '', statusText } = (finale?.data.properties ?? {}) as XmasProperties;
  const paragraphs = description.split(/\n{2,}/).filter(Boolean);

  return (
    <dialog ref={dialog} className={styles['overlay']} aria-labelledby={titleId} onClose={onClose}>
      {open && (
        <>
          <Snowfall flakes={90} />
          <div className={styles['glow']} aria-hidden />

          <div className={styles['content']}>
            <span className={styles['star']} aria-hidden>
              <Icon name="Star" size="inherit" />
            </span>
            <p className={styles['kicker']} id={titleId}>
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

          <button type="button" className={styles['close']} onClick={dismissFinale} aria-label="Close">
            ×
          </button>
        </>
      )}
    </dialog>
  );
}
