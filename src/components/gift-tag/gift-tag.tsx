import {
  PropertiesPanelHeaderContent,
  useSetSelection,
  useSingleSelectedElement,
  useStore,
} from '@workflowbuilder/sdk';
import type { WorkflowBuilderEdge, WorkflowBuilderNode } from '@workflowbuilder/sdk';
import { useReactFlow } from '@xyflow/react';

import styles from './gift-tag.module.css';

import { cameraDuration } from '../../app/motion';
import { NODE_KIND, STAGES, type XmasProperties } from '../../nodes/node-kinds';

const KIND_NAME: Record<string, string> = {
  [NODE_KIND.start]: 'Kick-off',
  [NODE_KIND.decision]: 'Big question',
  [NODE_KIND.task]: 'Elf task',
  [NODE_KIND.outcome]: 'Verdict',
  [NODE_KIND.end]: 'Grand finale',
};

const MAX_ROWS = 4;
/** Keep the target clear of the floating properties panel on the right. */
const FOCUS_PADDING = { top: '120px', bottom: '40px', left: '80px', right: '420px' } as const;

/**
 * A gift tag above the properties form: what the selected node is, where it
 * sits in the story, and the answers that lead in and out. Every row is a
 * shortcut that selects and flies to the node on the other end.
 */
export function GiftTag() {
  return (
    <PropertiesPanelHeaderContent>
      <GiftTagContent />
    </PropertiesPanelHeaderContent>
  );
}

function GiftTagContent() {
  const selection = useSingleSelectedElement();
  const nodes = useStore((store) => store.nodes);
  const edges = useStore((store) => store.edges);
  const setSelection = useSetSelection();
  const { fitView } = useReactFlow();

  if (!selection) return null;

  const byId = new Map(nodes.map((node) => [node.id, node]));
  const goTo = (id: string) => {
    setSelection({ nodeIds: [id] });
    void fitView({ nodes: [{ id }], duration: cameraDuration(600), maxZoom: 0.9, padding: FOCUS_PADDING });
  };

  if (selection.edge) {
    return <EdgeTag edge={selection.edge} byId={byId} goTo={goTo} />;
  }
  if (selection.node) {
    return <NodeTag node={selection.node} edges={edges} byId={byId} goTo={goTo} />;
  }
  return null;
}

type Lookup = Map<string, WorkflowBuilderNode>;

function titleOf(node: WorkflowBuilderNode | undefined): string {
  return String((node?.data.properties as XmasProperties | undefined)?.label ?? 'Unnamed step');
}

function NodeTag({
  node,
  edges,
  byId,
  goTo,
}: {
  node: WorkflowBuilderNode;
  edges: WorkflowBuilderEdge[];
  byId: Lookup;
  goTo: (id: string) => void;
}) {
  const properties = node.data.properties as XmasProperties;
  const incoming = edges.filter((edge) => edge.target === node.id);
  const outgoing = edges.filter((edge) => edge.source === node.id);
  const stage = properties.stage ? STAGES[properties.stage] : undefined;

  return (
    <section className={styles['tag']} aria-label="Gift tag">
      <span className={styles['hole']} aria-hidden />
      <div className={styles['pills']}>
        <span className={styles['kind']}>{KIND_NAME[node.type ?? ''] ?? 'Step'}</span>
        {stage && <span className={styles['pill']}>{stage.short}</span>}
        {properties.lane && <span className={styles['pill']}>{properties.lane}</span>}
      </div>

      <Connections
        title={incoming.length === 1 ? 'One way in' : `${incoming.length} ways in`}
        empty={node.data.isStartNode ? 'This is where the story begins.' : 'Nothing leads here yet.'}
        rows={incoming.map((edge) => ({
          id: edge.id,
          nodeId: edge.source,
          answer: edge.data?.label,
          text: titleOf(byId.get(edge.source)),
          direction: 'from' as const,
        }))}
        goTo={goTo}
      />
      <Connections
        title={outgoing.length > 1 ? `${outgoing.length} possible answers` : 'What happens next'}
        empty={
          node.type === NODE_KIND.end ? 'Every path ends here. Slow down.' : 'A dead end. Connect it to something.'
        }
        rows={outgoing.map((edge) => ({
          id: edge.id,
          nodeId: edge.target,
          answer: edge.data?.label,
          text: titleOf(byId.get(edge.target)),
          direction: 'to' as const,
        }))}
        goTo={goTo}
      />
    </section>
  );
}

function EdgeTag({ edge, byId, goTo }: { edge: WorkflowBuilderEdge; byId: Lookup; goTo: (id: string) => void }) {
  return (
    <section className={styles['tag']} aria-label="Gift tag">
      <span className={styles['hole']} aria-hidden />
      <div className={styles['pills']}>
        <span className={styles['kind']}>{edge.data?.label ? 'Answer' : 'Connection'}</span>
        {edge.data?.label && <span className={styles['answer']}>{edge.data.label}</span>}
      </div>
      <Connections
        title="Route"
        empty=""
        rows={[
          { id: 'from', nodeId: edge.source, text: titleOf(byId.get(edge.source)), direction: 'from' },
          { id: 'to', nodeId: edge.target, text: titleOf(byId.get(edge.target)), direction: 'to' },
        ]}
        goTo={goTo}
      />
    </section>
  );
}

type Row = { id: string; nodeId: string; text: string; answer?: string; direction: 'from' | 'to' };

function Connections({
  title,
  empty,
  rows,
  goTo,
}: {
  title: string;
  empty: string;
  rows: Row[];
  goTo: (id: string) => void;
}) {
  if (rows.length === 0 && !empty) return null;
  const shown = rows.slice(0, MAX_ROWS);

  return (
    <div className={styles['group']}>
      <p className={styles['group-title']}>{title}</p>
      {rows.length === 0 ? (
        <p className={styles['empty']}>{empty}</p>
      ) : (
        <ul className={styles['list']}>
          {shown.map((row) => (
            <li key={row.id}>
              <button type="button" className={styles['row']} onClick={() => goTo(row.nodeId)}>
                <span className={styles['arrow']} aria-hidden>
                  {row.direction === 'from' ? '←' : '→'}
                </span>
                {row.answer && <span className={styles['answer']}>{row.answer}</span>}
                <span className={styles['row-text']}>{row.text}</span>
              </button>
            </li>
          ))}
          {rows.length > MAX_ROWS && <li className={styles['more']}>and {rows.length - MAX_ROWS} more</li>}
        </ul>
      )}
    </div>
  );
}
