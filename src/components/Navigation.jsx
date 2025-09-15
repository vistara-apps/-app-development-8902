import React from 'react';
import { Home, Palette, DollarSign, Gift } from 'lucide-react';

const Navigation = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'remix', label: 'Remix', icon: Palette },
    { id: 'revenue', label: 'Revenue', icon: DollarSign },
    { id: 'rewards', label: 'Rewards', icon: Gift }
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-surface border-t border-border">
      <div className="flex">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex-1 p-4 flex flex-col items-center gap-1 transition-colors ${
              activeTab === item.id
                ? 'text-accent'
                : 'text-text/60 hover:text-text'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;