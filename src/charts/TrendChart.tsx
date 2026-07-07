import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';
import type { TrendPoint } from '../types';

interface Props {
  data: TrendPoint[];
  title?: string;
  loading?: boolean;
}

const TrendChart: React.FC<Props> = ({ data, title = '趋势分析', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;
    return {
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['数据流量', '用户活跃'],
        textStyle: { color: '#aab' },
        top: 0,
      },
      grid: { left: '3%', right: '4%', bottom: '3%', top: 40, containLabel: true },
      xAxis: {
        type: 'category',
        data: data.map(d => d.time),
        axisLine: { lineStyle: { color: '#334' } },
        axisLabel: { color: '#aab', fontSize: 10 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1a1a2e' } },
        axisLabel: { color: '#aab', fontSize: 10 },
      },
      series: [
        {
          name: '数据流量',
          type: 'line',
          data: data.map(d => d.value),
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#00d4ff', width: 2 },
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(0,212,255,0.25)' },
                { offset: 1, color: 'rgba(0,212,255,0.02)' },
              ],
            },
          },
        },
        {
          name: '用户活跃',
          type: 'line',
          data: data.map(d => d.value2 || 0),
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#a78bfa', width: 2 },
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(167,139,250,0.25)' },
                { offset: 1, color: 'rgba(167,139,250,0.02)' },
              ],
            },
          },
        },
      ],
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

export default TrendChart;
