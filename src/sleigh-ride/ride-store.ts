import { create } from 'zustand';

/** The parts of the editor a ride changes, and restores when it ends. */
export type EditorLayout = {
  isReadOnly: boolean;
  isPaletteOpen: boolean;
  isPropertiesPanelOpen: boolean;
};

type RideState = {
  active: boolean;
  /** Nodes visited in order; the last one is where the sleigh is now. */
  nodePath: string[];
  edgePath: string[];
  /**
   * How the editor looked before the ride. Kept here, not in a component, so
   * whichever button or key ends the ride restores the same layout.
   */
  editorBefore: EditorLayout | null;
  /** The visitor closed the finale. The next move clears it, so the next arrival shows it again. */
  finaleDismissed: boolean;
  /** Starts a ride, or restarts it. A restart keeps the layout saved by the first start. */
  start: (startId: string, editorNow: EditorLayout) => void;
  advance: (edgeId: string, targetId: string) => void;
  back: () => void;
  stop: () => void;
  dismissFinale: () => void;
};

const idle = { active: false, nodePath: [], edgePath: [], editorBefore: null, finaleDismissed: false };

/** The Sleigh Ride: a guided walk through the diagram, one answer at a time. */
export const useRideStore = create<RideState>((set) => ({
  ...idle,
  start: (startId, editorNow) =>
    set((state) => ({
      active: true,
      nodePath: [startId],
      edgePath: [],
      editorBefore: state.active ? state.editorBefore : editorNow,
      finaleDismissed: false,
    })),
  advance: (edgeId, targetId) =>
    set((state) => ({
      nodePath: [...state.nodePath, targetId],
      edgePath: [...state.edgePath, edgeId],
      finaleDismissed: false,
    })),
  back: () =>
    set((state) =>
      state.nodePath.length > 1
        ? { nodePath: state.nodePath.slice(0, -1), edgePath: state.edgePath.slice(0, -1), finaleDismissed: false }
        : state,
    ),
  stop: () => set(idle),
  dismissFinale: () => set({ finaleDismissed: true }),
}));

export type RideNodeState = 'off' | 'current' | 'visited' | 'idle';

/** How a node should look right now: lit up if the sleigh passed it, dimmed if not. */
export function useRideNodeState(nodeId: string): RideNodeState {
  return useRideStore((state) => {
    if (!state.active) return 'off';
    if (state.nodePath.at(-1) === nodeId) return 'current';
    return state.nodePath.includes(nodeId) ? 'visited' : 'idle';
  });
}
