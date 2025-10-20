import React, { useState } from 'react';
import { useTheme } from '../../context/themeContext';
import GroupedBarChart from './GroupedBarChart';
import EnhancedBarChart from './EnhancedBarChart';

interface BarChartProps {
  data: { day: string; amount: number; date: string }[] | 
        { day: string; income: number; expenses: number; remaining: number; date: string }[];
  title: string;
  type?: 'simple' | 'financial' | 'grouped' | 'enhanced';
  maxValue?: number;
}

const BarChart: React.FC<BarChartProps> = ({ data, title, type = 'simple', maxValue }) => {
  const { themeConfig } = useTheme();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  
  // Check if data is financial type
  const isFinancialData = (type === 'financial' || type === 'grouped' || type === 'enhanced') && data.length > 0 && 
    typeof (data[0] as any).income !== 'undefined';
  
  // Find the maximum value for scaling
  let calculatedMaxValue = 1;
  if (isFinancialData) {
    const financialData = data as { day: string; income: number; expenses: number; remaining: number; date: string }[];
    const allValues = financialData.flatMap(item => [item.income, item.expenses, item.remaining]);
    calculatedMaxValue = Math.max(...allValues, 1);
  } else {
    const simpleData = data as { day: string; amount: number; date: string }[];
    calculatedMaxValue = Math.max(...simpleData.map(item => item.amount), 1);
  }
  
  // Use provided maxValue or calculated one
  const finalMaxValue = maxValue || calculatedMaxValue;
  
  // Render enhanced bar chart if requested
  if (type === 'enhanced' && isFinancialData) {
    // Transform data to match EnhancedBarChart interface
    const enhancedData = (data as { day: string; income: number; expenses: number; remaining: number; date: string }[]);
    
    return (
      <EnhancedBarChart 
        data={enhancedData} 
        title={title} 
        maxValue={finalMaxValue} 
      />
    );
  }
  
  // Render grouped bar chart if requested
  if (type === 'grouped' && isFinancialData) {
    // Transform data to match GroupedBarChart interface
    const groupedData = (data as { day: string; income: number; expenses: number; remaining: number; date: string }[]).map(item => ({
      day: item.day,
      income: item.income,
      expenses: item.expenses,
      remaining: item.remaining
    }));
    
    return (
      <GroupedBarChart 
        data={groupedData} 
        title={title} 
        maxValue={finalMaxValue} 
      />
    );
  }
  
  return (
    <div className="p-6">
      <h3 className="text-xl font-bold text-text-primary mb-6">{title}</h3>
      <div className="flex items-end justify-between h-48 px-4 relative">
        {isFinancialData ? (
          // Financial data with stacked bars
          (data as { day: string; income: number; expenses: number; remaining: number; date: string }[]).map((item, index) => {
            const totalHeight = finalMaxValue > 0 ? ((item.income) / finalMaxValue) * 80 : 0;
            const isHovered = hoveredBar === index;
            
            // Calculate segment heights based on income (100%)
            const expensesHeight = item.income > 0 ? (item.expenses / item.income) * 100 : 0;
            const remainingHeight = item.income > 0 ? (item.remaining / item.income) * 100 : 0;
            
            return (
              <div 
                key={index} 
                className="flex flex-col items-center flex-1 px-2 relative"
                onMouseEnter={() => setHoveredBar(index)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div 
                    className="absolute bottom-full mb-2 px-3 py-2 rounded-lg shadow-lg z-10 whitespace-nowrap"
                    style={{ 
                      backgroundColor: '#1e293b',
                      color: 'white'
                    }}
                  >
                    <div className="text-sm font-bold text-blue-400">Income: ₹{item.income.toLocaleString('en-IN')}</div>
                    <div className="text-sm text-red-400">Spent: ₹{item.expenses.toLocaleString('en-IN')}</div>
                    <div className="text-sm text-green-400">Left: ₹{item.remaining.toLocaleString('en-IN')}</div>
                    <div className="text-xs opacity-90 mt-1">{item.day}</div>
                  </div>
                )}
                
                {/* Stacked Bars Container */}
                <div className="flex flex-col items-center flex-1 justify-end w-full">
                  <div 
                    className="w-4 transition-all duration-300 ease-out overflow-hidden rounded-t-sm"
                    style={{ 
                      height: `${totalHeight}%`,
                      minHeight: '24px',
                      opacity: isHovered ? 1 : 0.9,
                      transform: isHovered ? 'scaleX(1.2)' : 'scaleX(1)',
                      transformOrigin: 'bottom'
                    }}
                  >
                    {/* Vertical stacking from bottom to top */}
                    {/* 1. Blue (Income) - Full height background */}
                    <div 
                      className="absolute inset-0"
                      style={{ 
                        backgroundColor: '#3b82f6', // blue
                        opacity: 0.2
                      }}
                    ></div>
                    
                    {/* 2. Red (Expenses) - Bottom portion */}
                    <div 
                      className="absolute bottom-0 left-0 right-0 transition-all duration-300 ease-out"
                      style={{ 
                        height: `${expensesHeight}%`,
                        backgroundColor: '#ef4444', // red
                      }}
                    ></div>
                    
                    {/* 3. Green (Remaining) - Top portion */}
                    <div 
                      className="absolute top-0 left-0 right-0 transition-all duration-300 ease-out"
                      style={{ 
                        height: `${remainingHeight}%`,
                        backgroundColor: '#22c55e', // green
                      }}
                    ></div>
                  </div>
                </div>
                
                {/* Day label */}
                <div className="mt-3 text-center">
                  <div className="text-xs font-medium text-text-primary">{item.day}</div>
                </div>
              </div>
            );
          })
        ) : (
          // Simple data with single bars
          (data as { day: string; amount: number; date: string }[]).map((item, index) => {
            const barHeight = finalMaxValue > 0 ? (item.amount / finalMaxValue) * 80 : 0;
            const isHovered = hoveredBar === index;
            
            return (
              <div 
                key={index} 
                className="flex flex-col items-center flex-1 px-2 relative"
                onMouseEnter={() => setHoveredBar(index)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div 
                    className="absolute bottom-full mb-2 px-3 py-2 rounded-lg shadow-lg z-10 whitespace-nowrap"
                    style={{ 
                      backgroundColor: '#1e293b',
                      color: 'white'
                    }}
                  >
                    <div className="text-sm font-bold">₹{item.amount.toLocaleString('en-IN')}</div>
                    <div className="text-xs opacity-90">{item.day}</div>
                  </div>
                )}
                
                {/* Bar */}
                <div className="flex flex-col items-center flex-1 justify-end w-full">
                  <div 
                    className="w-4 rounded-t-sm transition-all duration-300 ease-out"
                    style={{ 
                      height: `${barHeight}%`,
                      backgroundColor: themeConfig.accentColor,
                      minHeight: '4px',
                      opacity: isHovered ? 1 : 0.8,
                      transform: isHovered ? 'scaleY(1.1)' : 'scaleY(1)',
                      transformOrigin: 'bottom'
                    }}
                  />
                </div>
                
                {/* Day label */}
                <div className="mt-3 text-center">
                  <div className="text-xs font-medium text-text-primary">{item.day}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
      
      {/* Legend for financial charts */}
      {isFinancialData && (
        <div className="flex justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded mr-2 opacity-20"></div>
            <span className="text-text-primary">Income</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span className="text-text-primary">Spent</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
            <span className="text-text-primary">Left</span>
          </div>
        </div>
      )}
      
      {/* Y-axis labels */}
      <div className="flex justify-between text-xs text-text-secondary mt-4 px-4">
        <span>₹0</span>
        <span>₹{(finalMaxValue / 2).toLocaleString('en-IN')}</span>
        <span>₹{finalMaxValue.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
};

export default BarChart;