import React from 'react';
import { Clock, Users, Zap, DollarSign } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'remix',
      icon: Zap,
      title: 'New remix created',
      description: 'Urban Beat Remix by @musicmaker',
      timestamp: '2 hours ago',
      amount: '+$0.15'
    },
    {
      id: 2,
      type: 'revenue',
      icon: DollarSign,
      title: 'Revenue split claimed',
      description: 'Digital Art Collection #3',
      timestamp: '4 hours ago',
      amount: '+$2.47'
    },
    {
      id: 3,
      type: 'community',
      icon: Users,
      title: 'New collaborator',
      description: '@designpro joined your project',
      timestamp: '6 hours ago',
      amount: null
    }
  ];

  return (
    <div className="bg-surface rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Recent Activity</h3>
        <Clock className="w-5 h-5 text-accent" />
      </div>
      
      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 p-2 hover:bg-bg rounded-md transition-colors">
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
              <activity.icon className="w-4 h-4 text-accent" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm">{activity.title}</div>
              <div className="text-xs text-text/70 truncate">{activity.description}</div>
              <div className="text-xs text-text/50">{activity.timestamp}</div>
            </div>
            
            {activity.amount && (
              <div className="text-accent font-semibold text-sm">
                {activity.amount}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2 text-sm text-accent hover:bg-accent/10 rounded-md transition-colors">
        View All Activity
      </button>
    </div>
  );
};

export default RecentActivity;