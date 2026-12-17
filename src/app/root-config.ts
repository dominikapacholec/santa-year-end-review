import type { BuiltInControls, WorkflowBuilderReactFlowProps } from '@workflowbuilder/sdk';

/*
 * Static configuration for <WorkflowBuilder.Root>. The SDK copies these into
 * module-level holders during render, so every value here must keep a stable
 * reference: declare at module scope, never inline in JSX.
 */

export const WORKFLOW_NAME = "Santa's Great Year-End Review";

/** Built-in editor-header controls that do not fit this app. */
export const builtInControls = {
  logo: false,
  folderName: false,
  version: false,
  publish: false,
  saveAsPdf: false,
  cleanUp: false,
  themeToggle: false,
  languageSelector: false,
  settings: false,
} satisfies BuiltInControls;

export const reactFlowProps = {
  zoomOnDoubleClick: false,
  // The diagram is laid out on card centre lines, not on the SDK's 18px grid;
  // snapping would nudge cards and put kinks into straight edges.
  snapToGrid: false,
  minZoom: 0.12,
  maxZoom: 1.6,
} satisfies WorkflowBuilderReactFlowProps;
