import { registerComponentDecorator } from '@workflowbuilder/sdk';
import type { EdgePathProps, WorkflowBuilderDecoratorWrapperProps, WorkflowBuilderPlugin } from '@workflowbuilder/sdk';

import { useRideStore } from './ride-store';

/**
 * During a Sleigh Ride, the edges already travelled glow in the "sleigh"
 * tone and every other edge fades out. Outside a ride, edges keep their
 * normal editing look.
 */
function RideEdgePath({ props, component: Component, children }: WorkflowBuilderDecoratorWrapperProps<EdgePathProps>) {
  const state = useRideStore((store) => {
    if (!store.active) return 'off';
    const index = store.edgePath.indexOf(props.edgeId);
    if (index === -1) return 'idle';
    return index === store.edgePath.length - 1 ? 'latest' : 'travelled';
  });

  if (state === 'off') return <>{children}</>;
  if (state === 'idle') return <Component {...props} runState="outOfRun" />;
  return <Component {...props} runState={state === 'latest' ? 'running' : 'completed'} tone="sleigh" />;
}

export const edgeHighlightPlugin: WorkflowBuilderPlugin = () => {
  registerComponentDecorator<EdgePathProps>('OptionalEdgePath', {
    place: 'wrapper',
    content: RideEdgePath,
    name: 'sleigh-ride-edges',
  });
};
