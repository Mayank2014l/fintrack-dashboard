import React, { useState } from 'react';
import { Sun, Moon, Search, Bell, LayoutDashboard, ReceiptText, LineChart, Wallet, Target } from 'lucide-react';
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

      {/* Right: Search, Role, Theme, Bell */}
      <div className="flex items-center gap-2 sm:gap-3 relative">
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 focus-within:border-primary transition-colors w-44">
          <Search size={14} className="text-textMuted shrink-0" />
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
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors border ${
            role === 'Admin'
              ? 'bg-danger/10 text-danger border-danger/20'
              : 'bg-primary/10 text-primary border-primary/20'
          }`}
        >
          {role}
        </button>

        <button onClick={toggleTheme} className="rounded-lg p-1.5 text-textMuted hover:bg-background hover:text-textMain transition-colors">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative rounded-lg p-1.5 text-textMuted hover:bg-background hover:text-textMain transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
          </button>
          <AnimatePresence>
            {isNotifOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-2 w-80 rounded-2xl glass-card shadow-2xl z-40 overflow-hidden"
                >
                  <div className="border-b border-border bg-black/5 dark:bg-white/5 px-4 py-3 flex items-center justify-between relative z-10">
                    <h3 className="text-sm font-semibold text-textMain">Notifications</h3>
                    <span className="rounded-full bg-danger/10 text-danger text-xs font-semibold px-2 py-0.5">1 unread</span>
                  </div>
                  <div className="relative z-10 max-h-72 overflow-y-auto divide-y divide-border">
                    {notifications.map((notif) => (
                      <div key={notif.id} className={`flex flex-col gap-0.5 p-4 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors ${notif.unread ? 'border-l-2 border-primary' : ''}`}>
                        <p className={`text-sm ${notif.unread ? 'font-semibold text-textMain' : 'text-textMuted'}`}>{notif.text}</p>
                        <span className="text-xs text-textMuted">{notif.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="relative z-10 border-t border-border bg-black/5 dark:bg-white/5 p-2.5 text-center">
                    <button className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity">Mark all as read</button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
