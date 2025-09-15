import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RemixStudio from './components/RemixStudio';
import RevenueHub from './components/RevenueHub';
import AudienceRewards from './components/AudienceRewards';
import Navigation from './components/Navigation';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'remix':
        return <RemixStudio />;
      case 'revenue':
        return <RevenueHub />;
      case 'rewards':
        return <AudienceRewards />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="w-full max-w-md mx-auto bg-surface shadow-modal">
        <Header />
        
        <main className="px-4 pb-20">
          {renderActiveComponent()}
        </main>
        
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

export default App;