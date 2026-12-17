import { getStoreNodes, useSetSelection, useWorkflowBuilderActions, useWorkflowBuilderState } from '@workflowbuilder/sdk';
import { useRef } from 'react';

import { NODE_KIND } from '../nodes/node-kinds';
import { useRideStore } from './ride-store';

/**
 * Starts and stops a ride. While riding, the editor is read-only and the side
 * panels step aside; stopping restores them as they were.
 */
export function useSleighRide() {
  const { setReadOnly, setPaletteOpen, setPropertiesPanelOpen } = useWorkflowBuilderActions();
  const { isReadOnly, isPaletteOpen, isPropertiesPanelOpen } = useWorkflowBuilderState();
  const setSelection = useSetSelection();
  const before = useRef({ isReadOnly, isPaletteOpen, isPropertiesPanelOpen });

  const start = () => {
    const startNode = getStoreNodes().find((node) => node.data.isStartNode || node.type === NODE_KIND.start);
    if (!startNode) return false;
    if (!useRideStore.getState().active) {
      before.current = { isReadOnly, isPaletteOpen, isPropertiesPanelOpen };
    }
    setSelection({});
    setReadOnly(true);
    setPaletteOpen(false);
    setPropertiesPanelOpen(false);
    useRideStore.getState().start(startNode.id);
    return true;
  };

  const stop = () => {
    useRideStore.getState().stop();
    setReadOnly(before.current.isReadOnly);
    setPaletteOpen(before.current.isPaletteOpen);
    setPropertiesPanelOpen(before.current.isPropertiesPanelOpen);
  };

  return { start, stop };
}
