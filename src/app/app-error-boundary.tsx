import { Component, type ErrorInfo, type ReactNode } from 'react';

import styles from './app-error-boundary.module.css';

import { clearSavedDiagram } from './persistence';

type AppErrorBoundaryProps = { children: ReactNode };
type AppErrorBoundaryState = { failed: boolean };

/**
 * Catches a crash while the app renders and offers a way out instead of a
 * blank page. A saved diagram the editor cannot draw would crash every
 * visit, so the fallback can also drop the saved copy.
 */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  override state: AppErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { failed: true };
  }

  override componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('The app crashed while rendering.', error, info.componentStack);
  }

  override render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className={styles['screen']}>
        <div className={styles['card']} role="alert">
          <h1 className={styles['title']}>The workshop tripped over a garland.</h1>
          <p className={styles['text']}>
            Something went wrong while drawing the diagram. Reloading usually helps. If it keeps happening, restore
            Santa&rsquo;s original plan; your saved edits will be lost.
          </p>
          <div className={styles['actions']}>
            <button type="button" className={styles['primary']} onClick={() => window.location.reload()}>
              Reload
            </button>
            <button
              type="button"
              className={styles['secondary']}
              onClick={() => {
                clearSavedDiagram();
                window.location.reload();
              }}
            >
              Restore the original diagram
            </button>
          </div>
        </div>
      </main>
    );
  }
}
