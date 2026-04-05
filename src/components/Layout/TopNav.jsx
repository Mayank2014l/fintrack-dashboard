import React, { useState } from 'react';
import { 
  Sun, Moon, Search, Bell, LayoutDashboard, ReceiptText, 
  LineChart, Wallet, Target, FileText, Menu, X, Sparkles, UserCircle 
} from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import MonthPicker from '../UI/MonthPicker';

const TopNav = ({ activeTab, setActiveTab }) => {
  const { theme, setTheme, role, setRole, searchQuery, setSearchQuery } = useFinance();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard',    icon: <LayoutDashboard size={18} /> },
    { name: 'Transactions', icon: <ReceiptText size={18} /> },
    { name: 'Insights',     icon: <LineChart size={18} /> },
    { name: 'Budget',       icon: <Wallet size={18} /> },
    { name: 'Goals',        icon: <Target size={18} /> },
    { name: 'Reports',      icon: <FileText size={18} /> },
    { name: 'AI Advisor',   icon: <Sparkles size={18} /> },
    { name: 'Profile',      icon: <UserCircle size={18} /> },
  ];

  const notifications = [
    { id: 1, text: 'You exceeded your dining budget.', time: '2h ago', unread: true },
    { id: 2, text: 'Salary credited successfully.', time: '1d ago', unread: false },
    { id: 3, text: 'New feature: Export to CSV is live!', time: '3d ago', unread: false },
  ];

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleNavClick = (name) => {
    setActiveTab(name);
    setIsMenuOpen(false);
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between nav-glass px-4 sm:px-6 sticky top-0 z-40 transition-colors duration-200">
      
      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 sm:hidden">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="p-2 rounded-xl bg-white/5 text-textMuted active:scale-95 transition-all"
        >
          <Menu size={22} />
        </button>
        <span className="text-lg font-black tracking-tight text-textMain gradient-text">FinTrack</span>
      </div>

      {/* Left: Brand + Nav (Desktop) */}
      <div className="hidden sm:flex items-center gap-5">
        <span className="text-xl font-black tracking-tighter text-textMain">FinTrack</span>
        <nav className="flex items-center gap-1 pl-4 border-l border-border/50">
          {navItems.slice(0, 5).map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all duration-300 ${
                activeTab === item.name
                  ? 'text-primary'
                  : 'text-textMuted hover:text-textMain'
              }`}
            >
              {item.icon}
              <span className="hidden lg:inline">{item.name}</span>
              {activeTab === item.name && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20 shadow-sm"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Right side: Search, Theme, Notifications */}
      <div className="flex items-center gap-2 sm:gap-4">
        <MonthPicker />
        
        <button 
          onClick={toggleTheme} 
          className="rounded-xl p-2.5 text-textMuted hover:bg-primary/10 hover:text-primary transition-all active:scale-90 relative"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="rounded-xl p-2.5 text-textMuted hover:bg-primary/10 hover:text-primary transition-all active:scale-90"
          >
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-danger border-2 border-background" />
          </button>
          <AnimatePresence>
            {isNotifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                className="absolute right-0 mt-3 w-72 rounded-2xl glass-card shadow-2xl z-50 border border-white/20 p-2"
              >
                <div className="p-3 border-b border-white/10 flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase text-textMuted tracking-widest">Alerts</h3>
                  <span className="text-[10px] font-bold bg-danger/10 text-danger px-2 py-0.5 rounded-full">New</span>
                </div>
                <div className="max-h-60 overflow-y-auto">
                   {notifications.map(n => (
                     <div key={n.id} className="p-3 rounded-xl hover:bg-white/5 transition-all mb-1 cursor-pointer">
                        <p className="text-[13px] text-textMain font-medium">{n.text}</p>
                        <span className="text-[10px] text-textMuted font-bold uppercase mt-1 block">{n.time}</span>
                     </div>
                   ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-blue-400 border border-white/20 flex items-center justify-center text-xs font-black text-white shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-all">
          JD
        </div>
      </div>

      {/* Mobile Drawer (Hamburger Menu) */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[80%] max-w-sm z-50 glass-card border-r border-white/10 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-2xl font-black tracking-tighter text-textMain gradient-text">Navigation</span>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-xl bg-white/5 text-textMuted active:scale-95"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.name)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border ${
                      activeTab === item.name
                        ? 'bg-primary/20 border-primary/30 text-primary'
                        : 'bg-white/5 border-transparent text-textMuted hover:bg-white/10'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${activeTab === item.name ? 'bg-primary/20 shadow-glow' : 'bg-white/5'}`}>
                      {item.icon}
                    </div>
                    <span className="text-base font-bold tracking-tight">{item.name}</span>
                  </button>
                ))}
              </div>

              <div className="absolute bottom-8 left-6 right-6 p-4 rounded-3xl bg-primary/5 border border-primary/10">
                 <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Account</p>
                 <p className="text-sm font-bold text-textMain">Mayank Pradhan</p>
                 <p className="text-xs text-textMuted">Pro Dashboard User</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default TopNav;
