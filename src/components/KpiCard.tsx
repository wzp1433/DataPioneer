import React from 'react';
import { formatNumber, formatPercent } from '../utils/format';

interface KpiCardProps {
  title: string;
  value: number;
  change?: number;
  prefix?: string;
  suffix?: string;
  icon?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, prefix = '', suffix = '', icon }) => {
  const isPositive = change !== undefined && change >= 0;
  return (
    <div className="kpi-card">
      {icon && <span className="kpi-card__icon">{icon}</span>}
      <div className="kpi-card__content">
        <div className="kpi-card__title">{title}</div>
        <div className="kpi-card__value">
          {prefix}{formatNumber(value)}{suffix}
        </div>
        {change !== undefined && (
          <div className={`kpi-card__change ${isPositive ? 'is-up' : 'is-down'}`}>
            <span className="kpi-card__arrow">{isPositive ? '▲' : '▼'}</span>
            {formatPercent(change)}
          </div>
        )}
      </div>
    </div>
  );
};

export default KpiCard;
