import { Icon, useStore } from '@workflowbuilder/sdk';
import type { WorkflowBuilderEdge, WorkflowBuilderNode } from '@workflowbuilder/sdk';
import { useReactFlow } from '@xyflow/react';
import { useEffect } from 'react';

import styles from './sleigh-ride-panel.module.css';

import { NODE_KIND, type XmasProperties } from '../nodes/node-kinds';
import { useRideStore } from './ride-store';
import { useSleighRide } from './use-sleigh-ride';

/** Keep the current stop and its options clear of the header bar and this panel. */
const CAMERA_PADDING = { top: '110px', bottom: '300px', left: '80px', right: '80px' } as const;

const props = (node?: WorkflowBuilderNode) => (node?.data.properties ?? {}) as XmasProperties;

type Choice = { edge: WorkflowBuilderEdge; target?: WorkflowBuilderNode };

/** The ride's dashboard: where you are, and what you can answer. */
export function SleighRidePanel() {
  const active = useRideStore((state) => state.active);
  return active ? <RidePanel /> : null;
}

function RidePanel() {
  const nodePath = useRideStore((state) => state.nodePath);
  const advance = useRideStore((state) => state.advance);
  const back = useRideStore((state) => state.back);
  const { start, stop } = useSleighRide();
  const nodes = useStore((store) => store.nodes);
  const edges = useStore((store) => store.edges);
  const { fitView } = useReactFlow();

  const currentId = nodePath.at(-1)!;
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const current = byId.get(currentId);
  const choices: Choice[] = edges
    .filter((edge) => edge.source === currentId)
    .map((edge) => ({ edge, target: byId.get(edge.target) }));

  const targetsKey = choices.map((choice) => choice.edge.target).join(',');

  // Fly the camera to the current stop and the places it can lead to.
  useEffect(() => {
    const ids = [currentId, ...(targetsKey ? targetsKey.split(',') : [])];
    const timer = window.setTimeout(() => {
      void fitView({ nodes: ids.map((id) => ({ id })), duration: 700, maxZoom: 1, padding: CAMERA_PADDING });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [currentId, targetsKey, fitView]);

  // Keyboard: 1–3 pick an answer, Backspace goes back, Escape leaves.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') stop();
      if (event.key === 'Backspace') back();
      const index = Number(event.key) - 1;
      const choice = choices[index];
      if (choice) advance(choice.edge.id, choice.edge.target);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!current) {
    return null;
  }

  const { label, description, lane } = props(current);
  const isEnd = current.type === NODE_KIND.end;
  const isFork = choices.length > 1 && choices.every((choice) => !choice.edge.data?.label);
  const prompt = isEnd
    ? 'You made it. Every path ends here.'
    : choices.length === 0
      ? 'This path got lost in the snow. Nothing leads on from here.'
      : isFork
        ? 'Pick a lane. The elves handle the rest.'
        : choices.length > 1
          ? 'Your answer?'
          : null;

  return (
    <aside className={styles['panel']} aria-live="polite" aria-label="Sleigh Ride">
      <header className={styles['top']}>
        <span className={styles['kicker']}>
          <Icon name="Sparkle" size="inherit" /> Sleigh Ride · stop {nodePath.length}
          {lane ? ` · ${lane}` : ''}
        </span>
        <div className={styles['top-actions']}>
          <button type="button" className={styles['link']} onClick={back} disabled={nodePath.length < 2}>
            ← Back
          </button>
          <button type="button" className={styles['link']} onClick={stop}>
            Leave the sleigh
          </button>
        </div>
      </header>

      <h2 className={styles['title']}>{label}</h2>
      {description && !isEnd && <p className={styles['description']}>{description}</p>}
      {prompt && <p className={styles['prompt']}>{prompt}</p>}

      <div className={styles['choices']}>
        {choices.map(({ edge, target }, index) => {
          const answer = edge.data?.label;
          const targetProps = props(target);
          const text = isFork ? (targetProps.lane ?? targetProps.label) : (targetProps.label ?? 'Continue');
          return (
            <button
              key={edge.id}
              type="button"
              className={styles['choice']}
              onClick={() => advance(edge.id, edge.target)}
            >
              <kbd className={styles['key']}>{index + 1}</kbd>
              {answer ? <span className={styles['answer']}>{answer}</span> : null}
              <span className={styles['choice-text']}>{answer ? text : `${isFork ? '' : 'Continue: '}${text}`}</span>
            </button>
          );
        })}
        {(isEnd || choices.length === 0) && (
          <button type="button" className={styles['primary']} onClick={start}>
            Ride again
          </button>
        )}
      </div>
    </aside>
  );
}
