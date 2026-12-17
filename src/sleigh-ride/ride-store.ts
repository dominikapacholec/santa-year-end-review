import { create } from 'zustand';

type RideState = {
  active: boolean;
  /** Nodes visited in order; the last one is where the sleigh is now. */
  nodePath: string[];
  edgePath: string[];
  start: (startId: string) => void;
  advance: (edgeId: string, targetId: string) => void;
  back: () => void;
  stop: () => void;
};

/** The Sleigh Ride: a guided walk through the diagram, one answer at a time. */
export const useRideStore = create<RideState>((set) => ({
  active: false,
  nodePath: [],
  edgePath: [],
  start: (startId) => set({ active: true, nodePath: [startId], edgePath: [] }),
  advance: (edgeId, targetId) =>
    set((state) => ({ nodePath: [...state.nodePath, targetId], edgePath: [...state.edgePath, edgeId] })),
  back: () =>
    set((state) =>
      state.nodePath.length > 1
        ? { nodePath: state.nodePath.slice(0, -1), edgePath: state.edgePath.slice(0, -1) }
        : state,
    ),
  stop: () => set({ active: false, nodePath: [], edgePath: [] }),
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
