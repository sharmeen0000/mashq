import { create } from 'zustand';

export interface SimStateStore {
  state: Record<string, unknown>;
  setStateValue: (key: string, value: unknown) => void;
  resetSimState: () => void;
}

export const useSimState = create<SimStateStore>((set) => ({
  state: {},
  setStateValue: (key, value) =>
    set((s) => ({
      state: { ...s.state, [key]: value },
    })),
  resetSimState: () => set({ state: {} }),
}));

