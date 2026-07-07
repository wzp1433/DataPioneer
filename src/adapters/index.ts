import type { DashboardData, FetchParams } from '../types';
import { fetchMockData } from './mockAdapter';
import { fetchApiData } from './apiAdapter';
import { logger } from '../utils/logger';

const MODULE = 'Adapter';

const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'mock';

export async function fetchDashboardData(params: FetchParams): Promise<DashboardData> {
  logger.info(MODULE, `Using data source: ${DATA_SOURCE}`);

  switch (DATA_SOURCE) {
    case 'api':
      return fetchApiData(params);
    case 'mock':
    default:
      return fetchMockData(params);
  }
}
