import type { DashboardData, FetchParams, TimeRange } from '../types';
import { logger } from '../utils/logger';

const MODULE = 'MockAdapter';

function seedRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getDataMultiplier(range: TimeRange): number {
  switch (range) {
    case 'today': return 0.03;
    case 'week': return 0.2;
    case 'month': return 1;
    case 'year': return 12;
  }
}

function getTrendPointCount(range: TimeRange): number {
  switch (range) {
    case 'today': return 24;
    case 'week': return 7;
    case 'month': return 30;
    case 'year': return 12;
  }
}

function generateTrendData(range: TimeRange, multiplier: number) {
  const count = getTrendPointCount(range);
  const rand = seedRandom(42);
  const data: { time: string; value: number; value2: number }[] = [];

  for (let i = 0; i < count; i++) {
    let label: string;
    if (range === 'today') label = `${String(i).padStart(2, '0')}:00`;
    else if (range === 'week') label = ['周一','周二','周三','周四','周五','周六','周日'][i];
    else if (range === 'month') label = `${i + 1}日`;
    else label = `${i + 1}月`;

    data.push({
      time: label,
      value: Math.round((2000 + rand() * 6000) * multiplier),
      value2: Math.round((1500 + rand() * 5000) * multiplier),
    });
  }
  return data;
}

function generateCategories(multiplier: number) {
  const names = ['数据采集', '数据清洗', '数据分析', '数据存储', '数据可视化', '数据安全'];
  const rand = seedRandom(99);
  return names.map(name => ({
    name,
    value: Math.round((300 + rand() * 800) * multiplier),
  }));
}

function generateRadar(multiplier: number) {
  const metrics = ['采集能力', '清洗效率', '分析深度', '存储规模', '可视化效果', '安全等级'];
  const rand = seedRandom(77);
  return [{
    name: '当前能力',
    max: 100,
    metrics: metrics.map(name => ({
      name,
      value: Math.round((40 + rand() * 55) * Math.min(multiplier * 2, 1.2)),
    })),
  }];
}

function generateMapData(multiplier: number) {
  const cities = [
    { name: '北京', value: [116.46, 39.92] },
    { name: '上海', value: [121.48, 31.22] },
    { name: '广州', value: [113.23, 23.16] },
    { name: '深圳', value: [114.07, 22.62] },
    { name: '成都', value: [104.06, 30.67] },
    { name: '杭州', value: [120.19, 30.26] },
    { name: '武汉', value: [114.31, 30.52] },
    { name: '南京', value: [118.78, 32.04] },
    { name: '重庆', value: [106.54, 29.59] },
    { name: '西安', value: [108.95, 34.27] },
  ];
  const rand = seedRandom(55);
  return cities.map(c => ({
    name: c.name,
    value: [c.value[0] + (rand() - 0.5) * 0.5, c.value[1] + (rand() - 0.5) * 0.5, Math.round(50 + rand() * 200 * multiplier)],
  }));
}

function generateRegionDistribution(): { name: string; value: number }[] {
  return [
    { name: '华东', value: 28450 }, { name: '华南', value: 22100 },
    { name: '华北', value: 19800 }, { name: '华中', value: 15200 },
    { name: '西南', value: 12300 }, { name: '西北', value: 8700 },
  ];
}

function generateTopList(multiplier: number) {
  const items = [
    '数据中台建设', '实时计算平台', '用户画像系统',
    '推荐引擎优化', '数据湖架构', 'AI模型训练',
    '埋点数据采集', 'ETL调度系统',
  ];
  const rand = seedRandom(33);
  return items.map(name => ({
    name,
    value: Math.round((500 + rand() * 1500) * multiplier),
  }));
}

function generateRealtimeStats(multiplier: number) {
  const rand = seedRandom(11);
  return [
    { label: '数据采集进度', value: Math.round((6500 + rand() * 200) * multiplier), total: 10000 },
    { label: '清洗任务完成', value: Math.round((4200 + rand() * 150) * multiplier), total: 5000 },
    { label: '分析任务执行', value: Math.round((180 + rand() * 10) * multiplier), total: 200 },
    { label: 'API调用次数', value: Math.round((8900 + rand() * 300) * multiplier), total: 10000 },
    { label: '存储空间使用', value: Math.round((3400 + rand() * 100) * multiplier), total: 5000 },
  ];
}

function generateKpi(multiplier: number) {
  const rand = seedRandom(123);
  const base = multiplier;
  return {
    totalData: Math.round((1280000 + rand() * 200000) * base),
    todayNew: Math.round((12000 + rand() * 8000) * base),
    activeUsers: Math.round((8600 + rand() * 2000) * base),
    systemLoad: Math.round((45 + rand() * 30)),
    dataGrowth: +(rand() * 20 - 2).toFixed(1),
    userGrowth: +(rand() * 15 - 1).toFixed(1),
    loadChange: +(rand() * 10 - 5).toFixed(1),
    newDataChange: +(rand() * 25 - 5).toFixed(1),
  };
}

export async function fetchMockData(params: FetchParams): Promise<DashboardData> {
  logger.info(MODULE, `Fetching mock data for range: ${params.timeRange}`);
  // Simulate network delay
  await new Promise(r => setTimeout(r, 300 + Math.random() * 200));

  const multiplier = getDataMultiplier(params.timeRange);

  const data: DashboardData = {
    kpi: generateKpi(multiplier),
    trend: generateTrendData(params.timeRange, multiplier),
    categories: generateCategories(multiplier),
    radar: generateRadar(multiplier),
    mapData: generateMapData(multiplier),
    regionDistribution: generateRegionDistribution(),
    topList: generateTopList(multiplier),
    realtimeStats: generateRealtimeStats(multiplier),
  };

  logger.debug(MODULE, 'Mock data generated', { timeRange: params.timeRange, multiplier });
  return data;
}
