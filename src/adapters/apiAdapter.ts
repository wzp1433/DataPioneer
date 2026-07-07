import type { DashboardData, FetchParams } from '../types';
import { logger } from '../utils/logger';

const MODULE = 'ApiAdapter';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export async function fetchApiData(params: FetchParams): Promise<DashboardData> {
  logger.info(MODULE, `Fetching API data for range: ${params.timeRange}`);

  const response = await fetch(`${API_BASE}/dashboard?range=${params.timeRange}`);

  if (!response.ok) {
    logger.error(MODULE, `API request failed: ${response.status} ${response.statusText}`);
    throw new Error(`API Error: ${response.status}`);
  }

  const data: DashboardData = await response.json();
  logger.debug(MODULE, 'API data received', { timeRange: params.timeRange });
  return data;
}
