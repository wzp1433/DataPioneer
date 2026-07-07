import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';
import type { CategoryItem } from '../types';

interface Props {
  data: CategoryItem[];
  title?: string;
  loading?: boolean;
}

const COLORS = ['#00d4ff', '#06b6d4', '#0ea5e9', '#38bdf8', '#7dd3fc', '#a78bfa'];

const RegionChart: React.FC<Props> = ({ data, title = '区域分布', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;
    return {
      tooltip: { trigger: 'item' },
      legend: {
        orient: 'vertical',
        right: '5%',
        top: 'center',
        textStyle: { color: '#aab', fontSize: 10 },
      },
      series: [{
        type: 'pie',
        radius: ['55%', '78%'],
        center: ['42%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 3, borderColor: '#0a0a1a', borderWidth: 3 },
        label: { show: false },
        emphasis: {
          label: { show: true, color: '#fff', fontSize: 14 },
          scaleSize: 8,
        },
        data: data.map((d, i) => ({
          value: d.value,
          name: d.name,
          itemStyle: { color: COLORS[i % COLORS.length] },
        })),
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

export default RegionChart;
