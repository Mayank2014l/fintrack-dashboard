import React, { useState } from 'react';
import TopNav from './components/Layout/TopNav';
import PageWrapper from './components/Layout/PageWrapper';
import CommandDock from './components/Layout/CommandDock';
import DashboardView from './components/Dashboard/DashboardView';
import TransactionsView from './components/Transactions/TransactionsView';
import InsightsView from './components/Insights/InsightsView';
import BudgetView from './components/Budget/BudgetView';
import GoalsView from './components/Goals/GoalsView';
import ReportsView from './components/Reports/ReportsView';
import AIAdvisorView from './components/AIAdvisor/AIAdvisorView';
import ProfileView from './components/Profile/ProfileView';
import NotificationsView from './components/Notifications/NotificationsView';
import TransactionModal from './components/Transactions/TransactionModal';
import FAB from './components/UI/FAB';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const openTxModal = (tx = null) => {
    setEditingTx(tx);
    setIsTxModalOpen(true);
  };

  const closeTxModal = () => {
    setIsTxModalOpen(false);
    setEditingTx(null);
  };

  const renderContent = () => {
    const props = { setActiveTab, openTxModal };
    switch (activeTab) {
      case 'Dashboard':    return <DashboardView {...props} />;
      case 'Transactions': return <TransactionsView onEditTx={openTxModal} />;
      case 'Insights':     return <InsightsView />;
      case 'Budget':       return <BudgetView />;
      case 'Goals':        return <GoalsView />;
      case 'Reports':      return <ReportsView />;
      case 'AI Advisor':   return <AIAdvisorView />;
      case 'Profile':      return <ProfileView />;
      case 'Notifications': return <NotificationsView />;
      default:             return <DashboardView {...props} />;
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
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </PageWrapper>

      {/* Floating Action Button */}
      <FAB />

      {/* Floating Command Dock */}
      <CommandDock activeTab={activeTab} setActiveTab={setActiveTab} openTxModal={openTxModal} />

      {/* Global Transaction Modal */}
      <AnimatePresence>
        {isTxModalOpen && (
          <TransactionModal 
            isOpen={isTxModalOpen} 
            onClose={closeTxModal} 
            editingTx={editingTx} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
