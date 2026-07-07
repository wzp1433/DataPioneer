import type { DashboardData, FetchParams } from '../types';
import { fetchDashboardData } from '../adapters';
import { logger } from '../utils/logger';

const MODULE = 'DataService';

class DataService {
  private cache = new Map<string, DashboardData>();

  async getAllData(params: FetchParams): Promise<DashboardData> {
    const key = params.timeRange;
    logger.info(MODULE, `getAllData called with timeRange: ${params.timeRange}`);

    // Return cached if available (simple in-memory cache)
    if (this.cache.has(key)) {
      logger.debug(MODULE, 'Returning cached data');
      return this.cache.get(key)!;
    }

    const data = await fetchDashboardData(params);
    this.cache.set(key, data);
    return data;
  }

  clearCache() {
    this.cache.clear();
    logger.debug(MODULE, 'Cache cleared');
  }
}

export const dataService = new DataService();
