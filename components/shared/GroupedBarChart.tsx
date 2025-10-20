import React from 'react';

interface GroupedBarChartProps {
  data: { 
    day: string; 
    income: number; 
    expenses: number; 
    remaining: number; 
  }[];
  title: string;
  maxValue: number;
}

const GroupedBarChart: React.FC<GroupedBarChartProps> = ({ data, title, maxValue }) => {
  // Find the actual maximum value for scaling
  const actualMaxValue = Math.max(maxValue, 1);
  
  return (
    <div className="p-6 bg-white">
      <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{title}</h3>
      
      {/* Chart container */}
      <div className="flex h-64">
        {/* Y-axis labels */}
        <div className="flex flex-col justify-between w-12 mr-2 text-xs text-gray-500">
          <span>₹{actualMaxValue.toLocaleString('en-IN')}</span>
          <span>₹{(actualMaxValue * 0.75).toLocaleString('en-IN')}</span>
          <span>₹{(actualMaxValue * 0.5).toLocaleString('en-IN')}</span>
          <span>₹{(actualMaxValue * 0.25).toLocaleString('en-IN')}</span>
          <span>₹0</span>
        </div>
        
        {/* Chart area */}
        <div className="flex-1 relative">
          {/* Horizontal grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="border-t border-gray-200"></div>
            <div className="border-t border-gray-200"></div>
            <div className="border-t border-gray-200"></div>
            <div className="border-t border-gray-200"></div>
            <div className="border-t border-gray-200"></div>
          </div>
          
          {/* Bars */}
          <div className="absolute inset-0 flex items-end justify-between px-4">
            {data.map((item, index) => {
              // Calculate bar heights as percentages
              const incomeHeight = (item.income / actualMaxValue) * 100;
              const expensesHeight = (item.expenses / actualMaxValue) * 100;
              const remainingHeight = (item.remaining / actualMaxValue) * 100;
              
              return (
                <div 
                  key={index} 
                  className="flex flex-col items-center mx-1"
                  style={{ width: '12%' }}
                >
                  {/* Group of three bars */}
                  <div className="flex items-end justify-center space-x-1 h-56">
                    {/* Blue bar - Monthly Income */}
                    <div 
                      className="w-3 bg-blue-500 rounded-sm"
                      style={{ height: `${incomeHeight}%` }}
                    ></div>
                    
                    {/* Green bar - Amount spend */}
                    <div 
                      className="w-3 bg-green-500 rounded-sm"
                      style={{ height: `${expensesHeight}%` }}
                    ></div>
                    
                    {/* Red bar - Amount left */}
                    <div 
                      className="w-3 bg-red-500 rounded-sm"
                      style={{ height: `${remainingHeight}%` }}
                    ></div>
                  </div>
                  
                  {/* Day label */}
                  <div className="mt-2 text-xs font-medium text-gray-700">
                    {item.day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex justify-center mt-8 space-x-8">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 mr-2"></div>
          <span className="text-sm text-gray-700">Monthly Income</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 mr-2"></div>
          <span className="text-sm text-gray-700">Amount spend</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 mr-2"></div>
          <span className="text-sm text-gray-700">Amount left</span>
        </div>
      </div>
    </div>
  );
};

export default GroupedBarChart;