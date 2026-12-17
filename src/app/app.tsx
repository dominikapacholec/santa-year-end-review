import { WorkflowBuilder } from '@workflowbuilder/sdk';
import type { WorkflowBuilderLoadContext } from '@workflowbuilder/sdk';

import styles from './app.module.css';

import { AppHeader } from '../components/app-header/app-header';
import { diagramTemplates, santaDiagram } from '../diagram/santa-diagram';
import { edgeTemplates } from '../edges/edge-templates';
import { appIcons } from '../icons';
import { paletteItems } from '../nodes/palette';
import { nodeTemplates } from '../nodes/templates/node-templates';
import { isValidConnection } from './connection-rules';
import { initialEdges, initialNodes, integration } from './persistence';
import { WORKFLOW_NAME, builtInControls, reactFlowProps } from './root-config';

function onLoad({ isEmpty, actions }: WorkflowBuilderLoadContext) {
  // The story is written in English; do not follow the browser's language.
  actions.setLanguage('en');
  if (isEmpty) {
    actions.loadWorkflow(santaDiagram);
  }
}

export function App() {
  return (
    <div className={styles['shell']}>
      <AppHeader />
      <main className={styles['workspace']}>
        <WorkflowBuilder.Root
          name={WORKFLOW_NAME}
          theme="light"
          layoutDirection="RIGHT"
          icons={appIcons}
          nodeTypes={paletteItems}
          nodeTemplates={nodeTemplates}
          edgeTemplates={edgeTemplates}
          diagramTemplates={diagramTemplates}
          initialNodes={initialNodes}
          initialEdges={initialEdges}
          integration={integration}
          onLoad={onLoad}
          isValidConnection={isValidConnection}
          builtInControls={builtInControls}
          reactFlowProps={reactFlowProps}
          edgeEndpoint="arrow"
        >
          <WorkflowBuilder.DefaultLayout />
        </WorkflowBuilder.Root>
      </main>
    </div>
  );
}
