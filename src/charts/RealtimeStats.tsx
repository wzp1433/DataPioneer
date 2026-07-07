import React from 'react';

interface StatItem {
  label: string;
  value: number;
  total: number;
}

interface Props {
  data: StatItem[];
  title?: string;
  loading?: boolean;
}

const RealtimeStats: React.FC<Props> = ({ data, title = '实时统计', loading = false }) => {
  return (
    <div className="chart-panel">
      <div className="chart-panel__header">
        <span className="chart-panel__title">{title}</span>
        {loading && <span className="chart-panel__loading">加载中...</span>}
      </div>
      <div className="realtime-stats">
        {data.map((item, i) => {
          const pct = Math.min(100, Math.round((item.value / item.total) * 100));
          return (
            <div key={i} className="realtime-stats__item">
              <div className="realtime-stats__label">
                <span>{item.label}</span>
                <span>{item.value.toLocaleString()} / {item.total.toLocaleString()}</span>
              </div>
              <div className="realtime-stats__bar">
                <div
                  className="realtime-stats__fill"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RealtimeStats;
