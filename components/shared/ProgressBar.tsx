import React from 'react';
import { useTheme } from '../../context/themeContext';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, className }) => {
  const { themeConfig } = useTheme();
  const percentage = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className={`w-full bg-white/20 rounded-full h-2.5 ${className}`}>
      <div
        className="h-2.5 rounded-full transition-all duration-500"
        style={{ 
          width: `${Math.min(percentage, 100)}%`,
          backgroundColor: themeConfig.progressBarColor
        }}
      ></div>
    </div>
  );
};

export default ProgressBar;