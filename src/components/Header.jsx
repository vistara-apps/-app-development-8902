import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Settings, ArrowLeft } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border">
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-surface rounded-md transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold gradient-text">CreatorShare</h1>
          <p className="text-sm text-text/70">Dashboard</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-surface rounded-md transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="scale-75">
          <ConnectButton showBalance={false} />
        </div>
      </div>
    </header>
  );
};

export default Header;