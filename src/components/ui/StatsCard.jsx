import React from 'react';

const StatsCard = ({ title, value, change, icon: Icon, color }) => {
  const isPositive = change.startsWith('+');
  
  return (
    <div className="bg-surface rounded-lg p-4 border border-border hover:border-accent/50 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          color === 'accent' ? 'bg-accent/20' : 'bg-primary/20'
        }`}>
          <Icon className={`w-4 h-4 ${
            color === 'accent' ? 'text-accent' : 'text-primary'
          }`} />
        </div>
        <div className={`text-xs font-medium ${
          isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          {change}
        </div>
      </div>
      <div className="font-bold text-lg mb-1">{value}</div>
      <div className="text-sm text-text/70">{title}</div>
    </div>
  );
};

export default StatsCard;