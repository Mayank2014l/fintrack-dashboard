import React from 'react';
import { Plus, ArrowDownLeft, ArrowUpRight, Wallet, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const QuickActions = ({ openTxModal, setActiveTab }) => {
  const actions = [
    { title: 'Add Income', icon: <ArrowDownLeft size={18} />, color: 'bg-success/10 text-success border-success/20 hover:bg-success/20' },
    { title: 'Add Expense', icon: <ArrowUpRight size={18} />, color: 'bg-danger/10 text-danger border-danger/20 hover:bg-danger/20' },
    { title: 'Set Budget', icon: <Wallet size={18} />, color: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20' },
    { title: 'New Goal', icon: <Target size={18} />, color: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[10px] font-bold text-textMuted uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles size={12} className="text-primary" /> Quick Actions
        </h3>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actions.map((action, idx) => (
          <motion.button
            key={idx}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (action.title === 'Add Income')  openTxModal({ type: 'income' });
              if (action.title === 'Add Expense') openTxModal({ type: 'expense' });
              if (action.title === 'Set Budget')  setActiveTab('Budget');
              if (action.title === 'New Goal')    setActiveTab('Goals');
            }}
            className={`flex items-center gap-2.5 rounded-2xl border p-3.5 transition-all group ${action.color}`}
          >
            <div className="h-8 w-8 rounded-xl bg-white/50 dark:bg-black/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
              {action.icon}
            </div>
            <span className="text-xs font-bold leading-tight text-left">{action.title}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
