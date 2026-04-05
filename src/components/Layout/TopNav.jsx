import React, { useState } from 'react';
import { Sun, Moon, Search, Bell, LayoutDashboard, ReceiptText, LineChart, Wallet, Target, FileText } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import MonthPicker from '../UI/MonthPicker';

const TopNav = ({ activeTab, setActiveTab }) => {
  const { theme, setTheme, role, setRole, searchQuery, setSearchQuery } = useFinance();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard',    icon: <LayoutDashboard size={16} /> },
    { name: 'Transactions', icon: <ReceiptText size={16} /> },
    { name: 'Insights',     icon: <LineChart size={16} /> },
    { name: 'Budget',       icon: <Wallet size={16} /> },
    { name: 'Goals',        icon: <Target size={16} /> },
    { name: 'Reports',      icon: <FileText size={16} /> },
  ];

  const notifications = [
    { id: 1, text: 'You exceeded your dining budget.', time: '2h ago', unread: true },
    { id: 2, text: 'Salary credited successfully.', time: '1d ago', unread: false },
    { id: 3, text: 'New feature: Export to CSV is live!', time: '3d ago', unread: false },
  ];

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const toggleRole = () => setRole(role === 'Admin' ? 'Viewer' : 'Admin');

  return (
    <header className="flex h-14 shrink-0 items-center justify-between nav-glass px-4 sm:px-6 sticky top-0 z-40 transition-colors duration-200">

      {/* Left: Brand + Nav */}
      <div className="flex items-center gap-5">
        <span className="text-base font-bold tracking-tight text-textMain hidden sm:block">FinTrack</span>

        <nav className="flex items-center gap-1 sm:pl-4 sm:border-l sm:border-border">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                activeTab === item.name
                  ? 'text-primary'
                  : 'text-textMuted hover:text-textMain hover:bg-background'
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.name}</span>
              {activeTab === item.name && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Right: Search, Role, Theme, Bell, Profile */}
      <div className="flex items-center gap-3 sm:gap-4 relative">
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1.5 focus-within:border-primary focus-within:bg-background transition-all w-44 group">
          <Search size={14} className="text-textMuted group-focus-within:text-primary transition-colors shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-textMain outline-none placeholder:text-textMuted"
          />
        </div>

        {/* Month Picker */}
        <MonthPicker />

        <button
          onClick={toggleRole}
          className={`hidden md:block rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-bold transition-all border shadow-sm active:scale-95 ${
            role === 'Admin'
              ? 'bg-danger/10 text-danger border-danger/20 hover:bg-danger/20'
              : 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20'
          }`}
        >
          {role}
        </button>

        <button 
          onClick={toggleTheme} 
          className="rounded-full p-2 text-textMuted hover:bg-primary/10 hover:text-primary transition-all active:scale-90 relative overflow-hidden group"
        >
          <motion.div
            initial={false}
            animate={{ rotate: theme === 'light' ? 0 : 180, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </motion.div>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative rounded-full p-2 text-textMuted hover:bg-primary/10 hover:text-primary transition-all active:scale-90 group"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger border-2 border-background animate-pulse" />
          </button>
          <AnimatePresence>
            {isNotifOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 12, scale: 0.95, filter: 'blur(10px)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="absolute right-0 mt-3 w-80 rounded-2xl glass-card shadow-2xl z-40 overflow-hidden border border-white/20 dark:border-white/5"
                >
                  <div className="border-b border-border bg-black/5 dark:bg-white/5 px-4 py-3.5 flex items-center justify-between relative z-10 backdrop-blur-md">
                    <h3 className="text-sm font-semibold text-textMain">Notifications</h3>
                    <span className="rounded-full bg-danger/10 text-danger text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide">1 unread</span>
                  </div>
                  <div className="relative z-10 max-h-80 overflow-y-auto divide-y divide-border/50">
                    {notifications.map((notif) => (
                      <div key={notif.id} className={`flex gap-3 p-4 hover:bg-primary/5 dark:hover:bg-primary/10 cursor-pointer transition-colors group ${notif.unread ? 'bg-primary/[0.03]' : ''}`}>
                        <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${notif.unread ? 'bg-primary' : 'bg-transparent'}`} />
                        <div className="flex flex-col gap-1">
                          <p className={`text-sm leading-snug ${notif.unread ? 'font-medium text-textMain' : 'text-textMuted'}`}>{notif.text}</p>
                          <span className="text-[10px] font-medium text-textMuted group-hover:text-primary transition-colors uppercase tracking-wider">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="relative z-10 border-t border-border bg-black/5 dark:bg-white/5 p-3 text-center backdrop-blur-md">
                    <button className="text-xs font-bold text-primary hover:opacity-80 transition-opacity uppercase tracking-widest">Mark all as read</button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar Placeholder */}
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 border-2 border-white/20 dark:border-white/10 flex items-center justify-center text-[10px] font-bold text-white shadow-lg cursor-pointer hover:scale-105 transition-transform active:scale-95">
          JD
        </div>
      </div>
    </header>
  );
};

export default TopNav;
