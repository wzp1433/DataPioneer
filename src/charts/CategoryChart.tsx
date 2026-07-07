import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';
import type { CategoryItem } from '../types';

interface Props {
  data: CategoryItem[];
  title?: string;
  loading?: boolean;
}

const CategoryChart: React.FC<Props> = ({ data, title = '分类统计', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '10%', bottom: '3%', top: 30, containLabel: true },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1a1a2e' } },
        axisLabel: { color: '#aab', fontSize: 10 },
      },
      yAxis: {
        type: 'category',
        data: data.map(d => d.name),
        axisLine: { lineStyle: { color: '#334' } },
        axisLabel: { color: '#aab', fontSize: 10 },
      },
      series: [{
        type: 'bar',
        data: data.map((d) => ({
          value: d.value,
          itemStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color: '#0ea5e9' },
                { offset: 1, color: '#06b6d4' },
              ],
            },
            borderRadius: [0, 4, 4, 0],
          },
        })),
        barWidth: 16,
        label: {
          show: true,
          position: 'right',
          color: '#aab',
          fontSize: 10,
        },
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

export default CategoryChart;
