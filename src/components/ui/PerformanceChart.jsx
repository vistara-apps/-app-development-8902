import React from 'react';
import { BarChart3 } from 'lucide-react';

const PerformanceChart = () => {
  const chartData = [
    { label: 'Mon', value: 65 },
    { label: 'Tue', value: 78 },
    { label: 'Wed', value: 90 },
    { label: 'Thu', value: 81 },
    { label: 'Fri', value: 96 },
    { label: 'Sat', value: 87 },
    { label: 'Sun', value: 74 }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="bg-surface rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Performance</h3>
        <BarChart3 className="w-5 h-5 text-accent" />
      </div>
      
      <div className="flex items-end justify-between h-24 gap-2">
        {chartData.map((data, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div className="w-full bg-border rounded-sm relative overflow-hidden">
              <div 
                className="bg-gradient-to-t from-accent to-primary rounded-sm transition-all duration-500"
                style={{ 
                  height: `${(data.value / maxValue) * 80}px`
                }}
              />
            </div>
            <div className="text-xs text-text/60 mt-2">{data.label}</div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <div className="text-sm text-text/70">
          Revenue Growth: <span className="text-accent font-semibold">+12.3%</span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;