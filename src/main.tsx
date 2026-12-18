import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@workflowbuilder/sdk/style.css';
import './styles/tokens.css';
import './styles/wb-theme.css';
import './styles/global.css';

import { App } from './app/app';
import { AppErrorBoundary } from './app/app-error-boundary';

const container = document.getElementById('app');
if (!container) {
  throw new Error('Missing #app container');
}

createRoot(container).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
