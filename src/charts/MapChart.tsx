import React, { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { useECharts } from '../hooks/useECharts';
import type { MapPoint } from '../types';

interface Props {
  data: MapPoint[];
  title?: string;
  loading?: boolean;
}

const MapChart: React.FC<Props> = ({ data, title = '地域分布', loading = false }) => {
  const option: EChartsOption | null = useMemo(() => {
    if (!data.length) return null;

    // Filter to valid coords
    const points = data
      .filter(d => d.value[0] > 0 && d.value[1] > 0)
      .map(d => ({
        name: d.name,
        value: [...d.value],
      }));

    return {
      tooltip: {
        trigger: 'item',
        formatter: (p: unknown) => {
          const item = p as { name: string; value: number[] };
          return `${item.name}<br/>经度: ${item.value[0].toFixed(2)}<br/>纬度: ${item.value[1].toFixed(2)}<br/>数据量: ${item.value[2] || 0}`;
        },
      },
      grid: { left: 0, right: 0, top: 20, bottom: 0 },
      xAxis: {
        type: 'value',
        min: 75,
        max: 135,
        show: false,
      },
      yAxis: {
        type: 'value',
        min: 18,
        max: 54,
        show: false,
      },
      series: [
        {
          type: 'scatter',
          data: points,
          symbolSize: (val: number[]) => Math.max(6, Math.min(24, (val[2] || 50) / 15)),
          itemStyle: {
            color: '#00d4ff',
            shadowBlur: 10,
            shadowColor: 'rgba(0,212,255,0.5)',
          },
          label: {
            show: true,
            formatter: '{b}',
            position: 'right',
            color: '#aab',
            fontSize: 10,
          },
          emphasis: {
            scale: 1.5,
            itemStyle: { color: '#38bdf8' },
          },
        },
        // Reference grid lines to simulate map boundaries
        {
          type: 'scatter',
          data: [
            [75, 18], [135, 18], [135, 54], [75, 54],
          ],
          symbolSize: 0,
          itemStyle: { opacity: 0 },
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

export default MapChart;
