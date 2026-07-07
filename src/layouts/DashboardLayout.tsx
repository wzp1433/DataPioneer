import React from 'react';
import { useScreenFit } from '../hooks/useScreenFit';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { scale, left, top } = useScreenFit(1920, 1080);

  return (
    <div className="screen-container">
      <div
        className="screen-content"
        style={{
          transform: `scale(${scale})`,
          left: `${left}px`,
          top: `${top}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
