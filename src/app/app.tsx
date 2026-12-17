import { WorkflowBuilder } from '@workflowbuilder/sdk';

import styles from './app.module.css';

import { AppHeader } from '../components/app-header/app-header';
import { edgeTemplates } from '../edges/edge-templates';
import { appIcons } from '../icons';
import { paletteItems } from '../nodes/palette';
import { nodeTemplates } from '../nodes/templates/node-templates';
import { isValidConnection } from './connection-rules';
import { WORKFLOW_NAME, builtInControls, reactFlowProps } from './root-config';

export function App() {
  return (
    <div className={styles['shell']}>
      <AppHeader />
      <main className={styles['workspace']}>
        <WorkflowBuilder.Root
          name={WORKFLOW_NAME}
          theme="light"
          icons={appIcons}
          nodeTypes={paletteItems}
          nodeTemplates={nodeTemplates}
          edgeTemplates={edgeTemplates}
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
