import { create } from "zustand";

interface PipBoyState {
  soundEnabled: boolean;
  toggleSound: () => void;
}

export const usePipBoyStore = create<PipBoyState>((set) => ({
  soundEnabled: true,
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
}));
