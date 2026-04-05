import React, { useState } from 'react';
import { Plus, X, ArrowUpRight, ArrowDownRight, Target, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAB = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { label: 'Add Income', icon: <ArrowDownRight size={20} />, color: 'bg-success text-white shadow-success/20' },
    { label: 'Add Expense', icon: <ArrowUpRight size={20} />, color: 'bg-danger text-white shadow-danger/20' },
    { label: 'Set Budget', icon: <Wallet size={20} />, color: 'bg-warning text-white shadow-warning/20' },
    { label: 'New Goal', icon: <Target size={20} />, color: 'bg-primary text-white shadow-primary/20' },
  ];

  return (
    <div className="fixed bottom-24 right-6 sm:bottom-10 sm:right-10 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end gap-3 mb-2">
            {actions.map((action, idx) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ delay: (actions.length - idx) * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                className="flex items-center gap-3 group px-1"
              >
                <span className="bg-black/80 dark:bg-white/10 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity translate-x-3 group-hover:translate-x-0 tracking-wide uppercase border border-white/10">
                  {action.label}
                </span>
                <button 
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all ${action.color}`}
                >
                  {action.icon}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`h-16 w-16 rounded-[22px] flex items-center justify-center shadow-2xl transition-all active:scale-90 relative overflow-hidden group ${
          isOpen ? 'bg-danger text-white rotate-45' : 'bg-primary text-white'
        }`}
      >
        <motion.div
           animate={{ rotate: isOpen ? 0 : 0 }}
           transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        >
          {isOpen ? <X size={28} /> : <Plus size={28} />}
        </motion.div>
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 dark:bg-black/60 backdrop-blur-[2px] z-[-1]" 
          onClick={() => setIsOpen(false)} 
        />
      )}
    </div>
  );
};

export default FAB;
