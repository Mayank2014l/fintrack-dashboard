import React, { useState } from 'react';
import TopNav from './components/Layout/TopNav';
import PageWrapper from './components/Layout/PageWrapper';
import CommandDock from './components/Layout/CommandDock';
import DashboardView from './components/Dashboard/DashboardView';
import TransactionsView from './components/Transactions/TransactionsView';
import InsightsView from './components/Insights/InsightsView';
import BudgetView from './components/Budget/BudgetView';
import GoalsView from './components/Goals/GoalsView';

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':    return <DashboardView setActiveTab={setActiveTab} />;
      case 'Transactions': return <TransactionsView />;
      case 'Insights':     return <InsightsView />;
      case 'Budget':       return <BudgetView />;
      case 'Goals':        return <GoalsView />;
      default:             return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-background">
      {/* Animated mesh background blobs */}
      <div className="mesh-bg">
        <div className="blob3" style={{
          position: 'absolute', width: '400px', height: '400px',
          top: '40%', left: '35%',
          background: 'radial-gradient(circle, rgba(52,211,153,0.15), transparent 70%)',
          borderRadius: '50%', filter: 'blur(80px)',
          animation: 'blob-3 26s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: '350px', height: '350px',
          top: '10%', right: '20%',
          background: 'radial-gradient(circle, rgba(251,113,133,0.10), transparent 70%)',
          borderRadius: '50%', filter: 'blur(80px)',
          animation: 'blob-2 30s ease-in-out infinite reverse',
        }} />
      </div>

      <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content with bottom padding for dock */}
      <PageWrapper trackKey={activeTab}>
        {renderContent()}
      </PageWrapper>

      {/* Floating Command Dock */}
      <CommandDock activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
