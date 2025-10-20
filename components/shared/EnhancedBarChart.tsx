import React, { useState } from 'react';

interface EnhancedBarChartProps {
  data: { 
    day: string; 
    income: number; 
    expenses: number; 
    remaining: number; 
    date: string;
  }[];
  title: string;
  maxValue: number;
}

const EnhancedBarChart: React.FC<EnhancedBarChartProps> = ({ data, title, maxValue }) => {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  
  // Find the actual maximum value for scaling
  const actualMaxValue = Math.max(maxValue, 1);
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  return (
    <div className="p-6 bg-white rounded-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{title}</h3>
      
      {/* Chart container */}
      <div className="flex flex-col">
        {/* Y-axis labels and chart area */}
        <div className="flex h-80">
          {/* Y-axis labels */}
          <div className="flex flex-col justify-between w-16 mr-2 text-xs text-gray-500 py-8">
            <span className="text-right">{formatCurrency(actualMaxValue)}</span>
            <span className="text-right">{formatCurrency(actualMaxValue * 0.8)}</span>
            <span className="text-right">{formatCurrency(actualMaxValue * 0.6)}</span>
            <span className="text-right">{formatCurrency(actualMaxValue * 0.4)}</span>
            <span className="text-right">{formatCurrency(actualMaxValue * 0.2)}</span>
            <span className="text-right">₹0</span>
          </div>
          
          {/* Chart area */}
          <div className="flex-1 relative">
            {/* Horizontal grid lines only (removed vertical lines) */}
            <div className="absolute inset-0 py-8">
              {[0, 0.2, 0.4, 0.6, 0.8, 1].map((ratio, index) => (
                <div 
                  key={index}
                  className="absolute w-full border-t border-gray-200"
                  style={{ bottom: `${ratio * 100}%` }}
                ></div>
              ))}
            </div>
            
            {/* Bars */}
            <div className="absolute inset-0 flex items-end justify-between px-4 pb-8 pt-8">
              {data.map((item, index) => {
                // Calculate bar heights as percentages
                const incomeHeight = (item.income / actualMaxValue) * 100;
                const expensesHeight = (item.expenses / actualMaxValue) * 100;
                const remainingHeight = (item.remaining / actualMaxValue) * 100;
                
                // Calculate positions for proper stacking
                const isHovered = hoveredBar === index;
                
                return (
                  <div 
                    key={index} 
                    className="flex flex-col items-center relative"
                    style={{ width: `${100 / data.length}%` }}
                    onMouseEnter={() => setHoveredBar(index)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Tooltip */}
                    {isHovered && (
                      <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-2 px-3 z-10 whitespace-nowrap shadow-lg">
                        <div className="font-bold text-blue-300">Income: {formatCurrency(item.income)}</div>
                        <div className="text-red-300">Spent: {formatCurrency(item.expenses)}</div>
                        <div className="text-green-300">Left: {formatCurrency(item.remaining)}</div>
                        <div className="text-gray-300 mt-1">{item.day}, {item.date}</div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                      </div>
                    )}
                    
                    {/* Group of three bars */}
                    <div className="flex items-end justify-center space-x-1 h-64 w-full">
                      {/* Blue bar - Monthly Income */}
                      <div 
                        className="w-3 bg-blue-500 rounded-t-sm transition-all duration-200"
                        style={{ 
                          height: `${incomeHeight}%`,
                          opacity: isHovered ? 1 : 0.8,
                          transform: isHovered ? 'scaleX(1.1)' : 'scaleX(1)',
                          transformOrigin: 'bottom'
                        }}
                      ></div>
                      
                      {/* Red bar - Amount spend */}
                      <div 
                        className="w-3 bg-red-500 rounded-t-sm transition-all duration-200"
                        style={{ 
                          height: `${expensesHeight}%`,
                          opacity: isHovered ? 1 : 0.8,
                          transform: isHovered ? 'scaleX(1.1)' : 'scaleX(1)',
                          transformOrigin: 'bottom'
                        }}
                      ></div>
                      
                      {/* Green bar - Amount left */}
                      <div 
                        className="w-3 bg-green-500 rounded-t-sm transition-all duration-200"
                        style={{ 
                          height: `${remainingHeight}%`,
                          opacity: isHovered ? 1 : 0.8,
                          transform: isHovered ? 'scaleX(1.1)' : 'scaleX(1)',
                          transformOrigin: 'bottom'
                        }}
                      ></div>
                    </div>
                    
                    {/* Day label - positioned below the bars area */}
                    <div className="mt-3 text-xs font-medium text-gray-700 absolute top-full left-1/2 transform -translate-x-1/2">
                      {item.day}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Summary stats */}
        <div className="flex justify-between mt-12 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="text-sm text-gray-500">Total Income</div>
            <div className="text-lg font-bold text-blue-500">
              {formatCurrency(data[0]?.income || 0)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500">Total Spent</div>
            <div className="text-lg font-bold text-red-500">
              {formatCurrency(data.reduce((sum, item) => sum + item.expenses, 0))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500">Remaining</div>
            <div className="text-lg font-bold text-green-500">
              {formatCurrency(data[0]?.remaining || 0)}
            </div>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex justify-center mt-6 space-x-6">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
          <span className="text-xs text-gray-700">Monthly Income</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
          <span className="text-xs text-gray-700">Amount Spent</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
          <span className="text-xs text-gray-700">Amount Left</span>
        </div>
      </div>
    </div>
  );
};

export default EnhancedBarChart;