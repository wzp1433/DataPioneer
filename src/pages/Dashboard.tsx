import React, { useEffect } from 'react';
import { useUIStore } from '../stores/uiStore';
import { useDataStore } from '../stores/dataStore';
import KpiCard from '../components/KpiCard';
import DatePicker from '../components/DatePicker';
import TrendChart from '../charts/TrendChart';
import CategoryChart from '../charts/CategoryChart';
import RadarChartComponent from '../charts/RadarChart';
import MapChart from '../charts/MapChart';
import RegionChart from '../charts/RegionChart';
import TopListChart from '../charts/TopListChart';
import RealtimeStats from '../charts/RealtimeStats';

const Dashboard: React.FC = () => {
  const timeRange = useUIStore(s => s.timeRange);
  const setTimeRange = useUIStore(s => s.setTimeRange);
  const loading = useUIStore(s => s.loading);
  const error = useUIStore(s => s.error);
  const data = useDataStore(s => s.data);
  const fetchAll = useDataStore(s => s.fetchAll);

  useEffect(() => {
    fetchAll(timeRange);
  }, [timeRange, fetchAll]);

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard__header">
        <div className="dashboard__title-group">
          <h1 className="dashboard__title">DataPioneer 数据先锋大屏</h1>
          <span className="dashboard__subtitle">DATA VISUALIZATION DASHBOARD</span>
        </div>
        <DatePicker value={timeRange} onChange={setTimeRange} />
        <div className="dashboard__clock">
          <Clock />
        </div>
      </header>

      {error && (
        <div className="dashboard__error">
          <span>数据加载失败: {error}</span>
          <button onClick={() => fetchAll(timeRange)}>重试</button>
        </div>
      )}

      {/* KPI Row */}
      <section className="dashboard__kpi-row">
        <KpiCard title="数据总量" value={data?.kpi.totalData ?? 0} change={data?.kpi.dataGrowth} suffix="条" icon="📊" />
        <KpiCard title="今日新增" value={data?.kpi.todayNew ?? 0} change={data?.kpi.newDataChange} suffix="条" icon="📈" />
        <KpiCard title="活跃用户" value={data?.kpi.activeUsers ?? 0} change={data?.kpi.userGrowth} suffix="人" icon="👥" />
        <KpiCard title="系统负载" value={data?.kpi.systemLoad ?? 0} change={data?.kpi.loadChange} suffix="%" icon="⚙️" />
      </section>

      {/* Main Content Grid */}
      <section className="dashboard__grid">
        {/* Row 1: Trend + Map + Category */}
        <div className="dashboard__grid-item dashboard__grid-item--trend">
          <TrendChart data={data?.trend ?? []} loading={loading} />
        </div>
        <div className="dashboard__grid-item dashboard__grid-item--map">
          <MapChart data={data?.mapData ?? []} loading={loading} />
        </div>
        <div className="dashboard__grid-item dashboard__grid-item--category">
          <CategoryChart data={data?.categories ?? []} loading={loading} />
        </div>

        {/* Row 2: Region + Radar + TopList */}
        <div className="dashboard__grid-item dashboard__grid-item--region">
          <RegionChart data={data?.regionDistribution ?? []} loading={loading} />
        </div>
        <div className="dashboard__grid-item dashboard__grid-item--radar">
          <RadarChartComponent data={data?.radar ?? []} loading={loading} />
        </div>
        <div className="dashboard__grid-item dashboard__grid-item--toplist">
          <TopListChart data={data?.topList ?? []} loading={loading} />
        </div>
      </section>

      {/* Bottom: Realtime Stats */}
      <section className="dashboard__bottom">
        <RealtimeStats data={data?.realtimeStats ?? []} loading={loading} />
      </section>
    </div>
  );
};

function Clock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const h = String(time.getHours()).padStart(2, '0');
  const m = String(time.getMinutes()).padStart(2, '0');
  const s = String(time.getSeconds()).padStart(2, '0');
  const y = time.getFullYear();
  const mo = String(time.getMonth() + 1).padStart(2, '0');
  const d = String(time.getDate()).padStart(2, '0');

  return (
    <div className="clock">
      <span className="clock__date">{y}-{mo}-{d}</span>
      <span className="clock__time">{h}:{m}:{s}</span>
    </div>
  );
}

export default Dashboard;
