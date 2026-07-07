// ==================== Time Range ====================
export type TimeRange = 'today' | 'week' | 'month' | 'year';

// ==================== KPI Data ====================
export interface KpiData {
  totalData: number;
  todayNew: number;
  activeUsers: number;
  systemLoad: number;
  dataGrowth: number;    // percentage
  userGrowth: number;    // percentage
  loadChange: number;    // percentage
  newDataChange: number; // percentage
}

// ==================== Trend Data ====================
export interface TrendPoint {
  time: string;
  value: number;
  value2?: number;
}

// ==================== Category Data ====================
export interface CategoryItem {
  name: string;
  value: number;
  percent?: number;
}

// ==================== Radar Data ====================
export interface RadarItem {
  name: string;
  max: number;
  metrics: { name: string; value: number }[];
}

// ==================== Map Data ====================
export interface MapPoint {
  name: string;
  value: number[];
}

// ==================== Bar Data ====================
export interface BarSeries {
  name: string;
  data: number[];
  color?: string;
}

// ==================== Dashboard Data ====================
export interface DashboardData {
  kpi: KpiData;
  trend: TrendPoint[];
  categories: CategoryItem[];
  radar: RadarItem[];
  mapData: MapPoint[];
  regionDistribution: CategoryItem[];
  topList: { name: string; value: number }[];
  realtimeStats: { label: string; value: number; total: number }[];
}

// ==================== Service Params ====================
export interface FetchParams {
  timeRange: TimeRange;
}
