import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, ReceiptText, LineChart, Wallet, Target, FileText, Sparkles, UserCircle } from 'lucide-react';

const NAV = [
  { name: 'Dashboard',    icon: LayoutDashboard, color: '#3b82f6' },
  { name: 'Transactions', icon: ReceiptText,      color: '#8b5cf6' },
  { name: 'Insights',     icon: LineChart,         color: '#10b981' },
  { name: 'Budget',       icon: Wallet,            color: '#f59e0b' },
  { name: 'Goals',        icon: Target,            color: '#fb7185' },
  { name: 'Reports',      icon: FileText,         color: '#6366f1' },
  { name: 'AI Advisor',   icon: Sparkles,         color: '#ec4899' },
  { name: 'Profile',      icon: UserCircle,       color: '#64748b' },
];

const FloatingSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex">
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 280, damping: 26 }}
        className="glass-pill flex flex-col gap-1.5 rounded-2xl px-2 py-3"
      >
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          return (
            <div key={item.name} className="group relative">
              <motion.button
                onClick={() => setActiveTab(item.name)}
                whileHover={{ scale: 1.12, x: 3 }}
                whileTap={{ scale: 0.90 }}
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                  isActive ? 'text-white' : 'text-textMuted hover:text-textMain'
                }`}
                style={isActive ? { color: 'white' } : {}}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: item.color }}
                    transition={{ type: 'spring', bounce: 0.22, duration: 0.45 }}
                  />
                )}
                <Icon size={18} className="relative z-10" />
              </motion.button>

              {/* Floating label tooltip on hover */}
              <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 hidden group-hover:flex items-center">
                <div className="glass-pill whitespace-nowrap rounded-xl px-3 py-1.5">
                  <span className="text-xs font-semibold text-textMain">{item.name}</span>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default FloatingSidebar;
