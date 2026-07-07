import { create } from 'zustand';
import type { TimeRange } from '../types';

interface UIState {
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  loading: boolean;
  setLoading: (v: boolean) => void;
  error: string | null;
  setError: (e: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  timeRange: 'month',
  setTimeRange: (range) => set({ timeRange: range }),
  loading: false,
  setLoading: (v) => set({ loading: v }),
  error: null,
  setError: (e) => set({ error: e }),
}));
