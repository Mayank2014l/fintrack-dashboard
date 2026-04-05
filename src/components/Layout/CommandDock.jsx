import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, ReceiptText, LineChart, Wallet, UserCircle 
} from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home',         icon: LayoutDashboard, tab: 'Dashboard' },
  { name: 'History',      icon: ReceiptText,     tab: 'Transactions' },
  { name: 'Analytics',    icon: LineChart,        tab: 'Insights' },
  { name: 'Budget',       icon: Wallet,           tab: 'Budget' },
  { name: 'Profile',      icon: UserCircle,       tab: 'Profile' },
];

const CommandDock = ({ activeTab, setActiveTab }) => {
  return (
    <>
      {/* 📱 Mobile: Standard Edge-to-Edge Bottom Bar (HIDDEN as per user request) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 hidden sm:hidden">
        <div className="bg-surface/80 backdrop-blur-2xl border-t border-white/10 flex items-center justify-around px-2 py-3 pb-8">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.tab)}
                className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
                  isActive ? 'text-primary' : 'text-textMuted'
                }`}
              >
                <div className={`relative flex items-center justify-center ${isActive ? 'scale-110' : ''}`}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav-dot"
                      className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(79,70,229,0.6)]"
                    />
                  )}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-tighter ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 🖥️ Desktop: Sleek Centered Pill */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden sm:block">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="glass-pill flex items-center gap-1 rounded-[28px] px-3 py-2.5 shadow-2xl border border-white/20"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.tab)}
                className={`relative flex items-center gap-2.5 rounded-[20px] px-5 py-3 transition-all duration-300 ${
                  isActive ? 'text-primary' : 'text-textMuted hover:text-textMain hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktop-dock-active"
                    className="absolute inset-0 rounded-[20px] bg-primary/10 border border-primary/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <Icon size={20} className="relative z-10" />
                <span className="relative z-10 text-[11px] font-black uppercase tracking-widest hidden lg:block">
                  {item.name}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

export default CommandDock;
