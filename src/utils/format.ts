export function formatNumber(n: number): string {
  if (n >= 1_0000_0000) return `${(n / 1_0000_0000).toFixed(1)}亿`;
  if (n >= 1_0000) return `${(n / 1_0000).toFixed(1)}万`;
  if (n >= 1000) return n.toLocaleString('zh-CN');
  return String(n);
}

export function formatPercent(n: number): string {
  const sign = n >= 0 ? '+' : '';
  return `${sign}${n.toFixed(1)}%`;
}

export function formatTime(date: Date, pattern = 'HH:mm:ss'): string {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return pattern.replace('HH', h).replace('mm', m).replace('ss', s);
}

export function padNumber(n: number, len = 2): string {
  return String(n).padStart(len, '0');
}
