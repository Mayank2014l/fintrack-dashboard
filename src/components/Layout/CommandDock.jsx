import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, ReceiptText, LineChart, Wallet, Target, Plus, X } from 'lucide-react';
import TransactionModal from '../Transactions/TransactionModal';

const DOCK_ITEMS = [
  { name: 'Dashboard',    icon: LayoutDashboard, tab: 'Dashboard' },
  { name: 'Transactions', icon: ReceiptText,     tab: 'Transactions' },
  { name: 'Insights',     icon: LineChart,        tab: 'Insights' },
  { name: 'Budget',       icon: Wallet,           tab: 'Budget' },
  { name: 'Goals',        icon: Target,           tab: 'Goals' },
];

const CommandDock = ({ activeTab, setActiveTab }) => {
  const { role } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      {/* Floating Bottom Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 28 }}
          className="glass-pill flex items-center gap-1 rounded-2xl px-3 py-2.5"
        >
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab;
            return (
              <motion.button
                key={item.name}
                onClick={() => setActiveTab(item.tab)}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.9 }}
                title={item.name}
                className={`relative flex flex-col items-center justify-center rounded-xl p-2.5 transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-textMuted hover:text-textMain'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="dock-active"
                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                  />
                )}
                <Icon size={20} className="relative z-10" />
                <span className="relative z-10 mt-0.5 text-[9px] font-semibold">{item.name}</span>
              </motion.button>
            );
          })}

          {/* Divider */}
          <div className="mx-1.5 h-8 w-px bg-border" />

          {/* Add Button */}
          {role === 'Admin' && (
            <motion.button
              onClick={() => setIsModalOpen(true)}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.88 }}
              className="squish flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-white shadow-lg glow-primary"
              title="Add Transaction"
            >
              <Plus size={22} strokeWidth={2.5} />
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} editingTx={null} />
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandDock;
