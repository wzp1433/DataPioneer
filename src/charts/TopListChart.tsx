import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';

interface Props {
  data: { name: string; value: number }[];
  title?: string;
  loading?: boolean;
}

const TopListChart: React.FC<Props> = ({ data, title = 'TOP 排行', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;
    const sorted = [...data].sort((a, b) => b.value - a.value);
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '8%', bottom: '3%', top: 30, containLabel: true },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1a1a2e' } },
        axisLabel: { color: '#aab', fontSize: 10 },
      },
      yAxis: {
        type: 'category',
        data: sorted.map(d => d.name),
        inverse: true,
        axisLine: { lineStyle: { color: '#334' } },
        axisLabel: { color: '#aab', fontSize: 10 },
        animationDuration: 300,
      },
      series: [{
        type: 'bar',
        data: sorted.map((d, i) => ({
          value: d.value,
          itemStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color: i < 3 ? '#f59e0b' : '#0ea5e9' },
                { offset: 1, color: i < 3 ? '#fbbf24' : '#06b6d4' },
              ],
            },
            borderRadius: [0, 4, 4, 0],
          },
        })),
        barWidth: 14,
        label: { show: true, position: 'right', color: '#aab', fontSize: 10 },
      }],
    };
  }, [data]);

  const chartRef = useECharts(option, loading);

  return (
    <div className="chart-panel">
      <div className="chart-panel__header">
        <span className="chart-panel__title">{title}</span>
      </div>
      <div ref={chartRef} className="chart-panel__body" />
    </div>
  );
};

export default TopListChart;
