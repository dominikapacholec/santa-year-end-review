import { useWorkflowBuilderActions } from '@workflowbuilder/sdk';
import { useEffect, useId, useRef, useState } from 'react';

import styles from './reset-button.module.css';

import { santaDiagram } from '../../diagram/santa-diagram';

/**
 * Restores Santa's original diagram after a confirmation (undo still works afterwards).
 * The confirmation opens on the safe choice, and closing it hands focus back to the button.
 */
export function ResetButton({ className }: { className?: string }) {
  const { loadWorkflow } = useWorkflowBuilderActions();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const keepEdits = useRef<HTMLButtonElement>(null);
  const popoverId = useId();
  const titleId = useId();

  const closeAndRefocus = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // Open on the safe choice.
    keepEdits.current?.focus();
    // A click elsewhere moves focus there, so it only closes.
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const reset = () => {
    loadWorkflow(santaDiagram);
    closeAndRefocus();
  };

  return (
    <div className={styles['wrapper']} ref={wrapper}>
      <button
        ref={trigger}
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        Reset layout
      </button>
      {open && (
        <div id={popoverId} className={styles['popover']} role="dialog" aria-labelledby={titleId}>
          <p id={titleId} className={styles['title']}>
            Restore Santa&rsquo;s original plan?
          </p>
          <p className={styles['text']}>
            Your moved nodes and edits go back to the workshop. You can still undo it with Ctrl/⌘ + Z.
          </p>
          <div className={styles['actions']}>
            <button type="button" className={styles['secondary']} onClick={closeAndRefocus} ref={keepEdits}>
              Keep my edits
            </button>
            <button type="button" className={styles['primary']} onClick={reset}>
              Reset diagram
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
