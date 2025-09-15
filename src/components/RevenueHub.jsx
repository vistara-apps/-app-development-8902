import React, { useState } from 'react';
import { PieChart, Users, DollarSign, TrendingUp, Settings } from 'lucide-react';

const RevenueHub = () => {
  const [selectedSplit, setSelectedSplit] = useState('content-1');

  const revenueSplits = [
    {
      id: 'content-1',
      title: 'Digital Art Collection',
      totalRevenue: '$1,245',
      splits: [
        { name: 'Original Creator', percentage: 60, amount: '$747' },
        { name: 'Remix Artist', percentage: 25, amount: '$311' },
        { name: 'Community Pool', percentage: 15, amount: '$187' }
      ]
    },
    {
      id: 'content-2',
      title: 'Music Remix Pack',
      totalRevenue: '$892',
      splits: [
        { name: 'Original Producer', percentage: 70, amount: '$624' },
        { name: 'Vocalist', percentage: 20, amount: '$178' },
        { name: 'Platform Fee', percentage: 10, amount: '$90' }
      ]
    }
  ];

  const currentSplit = revenueSplits.find(split => split.id === selectedSplit);

  return (
    <div className="py-6 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold mb-2">Revenue Sharing Hub</h2>
        <p className="text-text/70">Manage and track revenue distribution</p>
      </div>

      {/* Revenue Overview */}
      <div className="glass-effect rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Total Revenue</h3>
          <TrendingUp className="w-5 h-5 text-accent" />
        </div>
        <div className="text-2xl font-bold gradient-text mb-2">$4,387</div>
        <div className="text-sm text-text/70">+12.3% from last month</div>
      </div>

      {/* Content Selection */}
      <div className="space-y-3">
        <h3 className="font-semibold">Revenue Splits</h3>
        {revenueSplits.map((split) => (
          <button
            key={split.id}
            onClick={() => setSelectedSplit(split.id)}
            className={`w-full p-4 rounded-lg border text-left transition-all ${
              selectedSplit === split.id
                ? 'border-accent bg-accent/10'
                : 'border-border hover:border-accent/50'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium">{split.title}</div>
                <div className="text-sm text-text/70">{split.totalRevenue} total</div>
              </div>
              <PieChart className="w-5 h-5" />
            </div>
          </button>
        ))}
      </div>

      {/* Detailed Split View */}
      {currentSplit && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Distribution Details</h3>
            <button className="p-2 hover:bg-surface rounded-md transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            {currentSplit.splits.map((split, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{split.name}</div>
                    <div className="text-xs text-text/70">{split.percentage}%</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-accent">{split.amount}</div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Claim Revenue
          </button>
        </div>
      )}
    </div>
  );
};

export default RevenueHub;