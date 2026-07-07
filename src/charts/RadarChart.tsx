import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';
import type { RadarItem } from '../types';

interface Props {
  data: RadarItem[];
  title?: string;
  loading?: boolean;
}

const RadarChartComponent: React.FC<Props> = ({ data, title = '能力雷达', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;
    const indicators = data[0].metrics.map(m => ({
      name: m.name,
      max: data[0].max,
    }));
    return {
      tooltip: {},
      legend: {
        data: data.map(d => d.name),
        textStyle: { color: '#aab' },
        bottom: 0,
      },
      radar: {
        indicator: indicators,
        axisName: { color: '#aab', fontSize: 10 },
        splitArea: {
          areaStyle: { color: ['rgba(0,212,255,0.02)', 'rgba(0,212,255,0.04)'] },
        },
        splitLine: { lineStyle: { color: '#1a1a2e' } },
        axisLine: { lineStyle: { color: '#334' } },
      },
      series: data.map((d, i) => ({
        type: 'radar',
        name: d.name,
        data: [{ value: d.metrics.map(m => m.value), name: d.name }],
        symbol: 'none',
        areaStyle: { opacity: 0.15 },
        lineStyle: { color: i === 0 ? '#00d4ff' : '#a78bfa', width: 2 },
        itemStyle: { color: i === 0 ? '#00d4ff' : '#a78bfa' },
      })),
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

export default RadarChartComponent;
