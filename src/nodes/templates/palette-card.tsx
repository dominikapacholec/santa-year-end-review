import { Icon } from '@workflowbuilder/sdk';
import type { WorkflowBuilderNodeTemplateProps } from '@workflowbuilder/sdk';
import type { ComponentType } from 'react';

import styles from './palette-card.module.css';

type Role = 'start' | 'decision' | 'outcome' | 'task' | 'end';

const ROLE_LABEL: Record<Role, string> = {
  start: 'Start',
  decision: 'Decision',
  outcome: 'Outcome',
  task: 'Task',
  end: 'End',
};

/**
 * Same-size entry for the Nodes Library. The SDK renders palette previews with
 * the node template itself and `showHandles={false}`; the real cards differ in
 * size on purpose, which looks chaotic in a list.
 */
function PaletteCard({ role, icon, label, description }: { role: Role } & WorkflowBuilderNodeTemplateProps) {
  return (
    <div className={styles['card']} data-role={role}>
      <span className={styles['icon']} aria-hidden>
        <Icon name={icon} size="inherit" />
      </span>
      <span className={styles['text']}>
        <span className={styles['role']}>{ROLE_LABEL[role]}</span>
        <span className={styles['label']}>{label}</span>
        {description && <span className={styles['description']}>{description}</span>}
      </span>
    </div>
  );
}

/** Canvas gets the full template; the Nodes Library gets a uniform card. */
export function withPaletteCard(
  Template: ComponentType<WorkflowBuilderNodeTemplateProps>,
  role: Role,
): ComponentType<WorkflowBuilderNodeTemplateProps> {
  function NodeOrPaletteCard(props: WorkflowBuilderNodeTemplateProps) {
    // Same check the SDK's own templates use: no handles means palette preview.
    return props.showHandles === false ? <PaletteCard role={role} {...props} /> : <Template {...props} />;
  }
  NodeOrPaletteCard.displayName = `WithPaletteCard(${role})`;
  return NodeOrPaletteCard;
}
