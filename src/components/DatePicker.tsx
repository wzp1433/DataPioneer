import React from 'react';
import type { TimeRange } from '../types';

interface DatePickerProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
}

const OPTIONS: { label: string; value: TimeRange }[] = [
  { label: '今日', value: 'today' },
  { label: '本周', value: 'week' },
  { label: '本月', value: 'month' },
  { label: '本年', value: 'year' },
];

const DatePicker: React.FC<DatePickerProps> = ({ value, onChange }) => {
  return (
    <div className="date-picker">
      {OPTIONS.map(opt => (
        <button
          key={opt.value}
          className={`date-picker__btn ${value === opt.value ? 'is-active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

export default DatePicker;
