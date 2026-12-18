import {
  getStoreNodes,
  useSetSelection,
  useWorkflowBuilderActions,
  useWorkflowBuilderState,
} from '@workflowbuilder/sdk';

import { NODE_KIND } from '../nodes/node-kinds';
import { useRideStore } from './ride-store';

/**
 * Starts and stops a ride. While riding, the editor is read-only and the side
 * panels step aside; stopping restores them as they were, whichever component
 * ends the ride.
 */
export function useSleighRide() {
  const { setReadOnly, setPaletteOpen, setPropertiesPanelOpen } = useWorkflowBuilderActions();
  const { isReadOnly, isPaletteOpen, isPropertiesPanelOpen } = useWorkflowBuilderState();
  const setSelection = useSetSelection();

  const start = () => {
    const startNode = getStoreNodes().find((node) => node.data.isStartNode || node.type === NODE_KIND.start);
    if (!startNode) return false;
    setSelection({});
    setReadOnly(true);
    setPaletteOpen(false);
    setPropertiesPanelOpen(false);
    useRideStore.getState().start(startNode.id, { isReadOnly, isPaletteOpen, isPropertiesPanelOpen });
    return true;
  };

  const stop = () => {
    const { active, editorBefore, stop: endRide } = useRideStore.getState();
    if (!active) return;
    endRide();
    if (editorBefore) {
      setReadOnly(editorBefore.isReadOnly);
      setPaletteOpen(editorBefore.isPaletteOpen);
      setPropertiesPanelOpen(editorBefore.isPropertiesPanelOpen);
    }
  };

  return { start, stop };
}
