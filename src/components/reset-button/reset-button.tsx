import { useWorkflowBuilderActions } from '@workflowbuilder/sdk';
import { useEffect, useRef, useState } from 'react';

import styles from './reset-button.module.css';

import { santaDiagram } from '../../diagram/santa-diagram';

/** Restores Santa's original diagram after a confirmation (undo still works afterwards). */
export function ResetButton({ className }: { className?: string }) {
  const { loadWorkflow } = useWorkflowBuilderActions();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const reset = () => {
    loadWorkflow(santaDiagram);
    setOpen(false);
  };

  return (
    <div className={styles['wrapper']} ref={ref}>
      <button type="button" className={className} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Reset layout
      </button>
      {open && (
        <div className={styles['popover']} role="dialog" aria-label="Reset the diagram">
          <p className={styles['title']}>Restore Santa&rsquo;s original plan?</p>
          <p className={styles['text']}>
            Your moved nodes and edits go back to the workshop. You can still undo it with Ctrl/⌘ + Z.
          </p>
          <div className={styles['actions']}>
            <button type="button" className={styles['secondary']} onClick={() => setOpen(false)}>
              Keep my edits
            </button>
            <button type="button" className={styles['primary']} onClick={reset} autoFocus>
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
