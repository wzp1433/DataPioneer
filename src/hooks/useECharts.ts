import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';

export function useECharts(option: EChartsOption | null, loading = false) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    instanceRef.current = echarts.init(chartRef.current);
    return () => { instanceRef.current?.dispose(); };
  }, []);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    if (loading) {
      inst.showLoading();
    } else {
      inst.hideLoading();
      if (option) inst.setOption(option, true);
    }
  }, [option, loading]);

  // Resize on window resize
  useEffect(() => {
    const handler = () => instanceRef.current?.resize();
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return chartRef;
}
