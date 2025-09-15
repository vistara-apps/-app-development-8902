import React from 'react';
import { Star, Trophy, Gift, Users, TrendingUp } from 'lucide-react';

const AudienceRewards = () => {
  const rewardTiers = [
    {
      name: 'Bronze Creator',
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-600/20',
      requirements: '10+ Engagements',
      reward: '0.001 ETH',
      earned: true
    },
    {
      name: 'Silver Remix',
      icon: Trophy,
      color: 'text-gray-400',
      bg: 'bg-gray-400/20',
      requirements: '50+ Remixes',
      reward: '0.005 ETH',
      earned: true
    },
    {
      name: 'Gold Community',
      icon: Gift,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/20',
      requirements: '100+ Contributions',
      reward: '0.01 ETH',
      earned: false
    }
  ];

  const engagementStats = [
    { label: 'Likes Given', value: 127, reward: '0.002 ETH' },
    { label: 'Comments', value: 43, reward: '0.001 ETH' },
    { label: 'Shares', value: 18, reward: '0.003 ETH' },
    { label: 'Quality Feedback', value: 9, reward: '0.005 ETH' }
  ];

  return (
    <div className="py-6 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold mb-2">Audience Rewards</h2>
        <p className="text-text/70">Earn tokens for engagement and contributions</p>
      </div>

      {/* Total Rewards Earned */}
      <div className="glass-effect rounded-lg p-4 text-center">
        <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
          <TrendingUp className="w-6 h-6 text-accent" />
        </div>
        <div className="text-2xl font-bold gradient-text">0.011 ETH</div>
        <div className="text-sm text-text/70">Total Rewards Earned</div>
      </div>

      {/* Reward Tiers */}
      <div className="space-y-4">
        <h3 className="font-semibold">Achievement Badges</h3>
        <div className="space-y-3">
          {rewardTiers.map((tier, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all ${
                tier.earned 
                  ? 'border-accent bg-accent/10' 
                  : 'border-border opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${tier.bg} rounded-full flex items-center justify-center`}>
                  <tier.icon className={`w-5 h-5 ${tier.color}`} />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{tier.name}</div>
                  <div className="text-sm text-text/70">{tier.requirements}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-accent">{tier.reward}</div>
                  {tier.earned && (
                    <div className="text-xs text-accent">✓ Earned</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement Breakdown */}
      <div className="space-y-4">
        <h3 className="font-semibold">Engagement Rewards</h3>
        <div className="space-y-3">
          {engagementStats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-sm">{stat.label}</div>
                  <div className="text-xs text-text/70">{stat.value} actions</div>
                </div>
              </div>
              <div className="text-accent font-semibold">{stat.reward}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Claim Button */}
      <button className="w-full bg-accent text-bg py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors">
        Claim All Rewards
      </button>
    </div>
  );
};

export default AudienceRewards;