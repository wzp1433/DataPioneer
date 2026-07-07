import { create } from 'zustand';
import type { DashboardData, TimeRange } from '../types';
import { dataService } from '../services/dataService';
import { useUIStore } from './uiStore';
import { logger } from '../utils/logger';

const MODULE = 'DataStore';

interface DataState {
  data: DashboardData | null;
  fetchAll: (timeRange: TimeRange) => Promise<void>;
}

export const useDataStore = create<DataState>((set) => ({
  data: null,
  fetchAll: async (timeRange) => {
    const { setLoading, setError } = useUIStore.getState();
    setLoading(true);
    setError(null);
    logger.info(MODULE, `Fetching data for ${timeRange}`);
    try {
      const data = await dataService.getAllData({ timeRange });
      set({ data });
      logger.debug(MODULE, 'Data fetch success', { kpi: data.kpi });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      logger.error(MODULE, `Fetch failed: ${msg}`);
      setError(msg);
    } finally {
      setLoading(false);
    }
  },
}));
