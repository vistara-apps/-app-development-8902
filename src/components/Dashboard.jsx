import React from 'react';
import { TrendingUp, Users, DollarSign, Zap } from 'lucide-react';
import StatsCard from './ui/StatsCard';
import PerformanceChart from './ui/PerformanceChart';
import RecentActivity from './ui/RecentActivity';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$4,387',
      change: '+12.3%',
      icon: DollarSign,
      color: 'accent'
    },
    {
      title: 'Active Remixes',
      value: '156',
      change: '+8.7%',
      icon: Zap,
      color: 'primary'
    },
    {
      title: 'Community',
      value: '2.1K',
      change: '+15.2%',
      icon: Users,
      color: 'accent'
    },
    {
      title: 'Engagement',
      value: '94%',
      change: '+5.1%',
      icon: TrendingUp,
      color: 'primary'
    }
  ];

  return (
    <div className="space-y-6 py-6">
      {/* Creator Economy Circle */}
      <div className="flex flex-col items-center py-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-accent animate-glow flex items-center justify-center bg-surface">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text">94%</div>
              <div className="text-xs text-text/70">Efficiency</div>
            </div>
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full animate-pulse-slow"></div>
        </div>
        <h2 className="text-lg font-semibold mt-4 mb-2">Creator Economy</h2>
        <p className="text-sm text-text/70 text-center px-4">
          Your content ecosystem is thriving with fair revenue distribution
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Performance Chart */}
      <PerformanceChart />

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
};

export default Dashboard;