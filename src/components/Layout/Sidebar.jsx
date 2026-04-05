import React from 'react';
import { LayoutDashboard, ReceiptText, LineChart, Wallet, Target, FileText, Sparkles, UserCircle, X } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, closeMobileMenu }) => {
  const navItems = [
    { name: 'Dashboard',    icon: <LayoutDashboard size={20} /> },
    { name: 'Transactions', icon: <ReceiptText size={20} /> },
    { name: 'Insights',     icon: <LineChart size={20} /> },
    { name: 'Budget',       icon: <Wallet size={20} /> },
    { name: 'Goals',        icon: <Target size={20} /> },
    { name: 'Reports',      icon: <FileText size={20} /> },
    { name: 'AI Advisor',   icon: <Sparkles size={20} /> },
    { name: 'Profile',      icon: <UserCircle size={20} /> },
  ];

  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-surface text-textMain transition-colors duration-200">
      {/* Logo Area */}
      <div className="flex h-16 shrink-0 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <span className="font-bold">F</span>
          </div>
          <span className="text-xl font-bold tracking-tight">FinTrack</span>
        </div>
        <button className="lg:hidden text-textMuted hover:text-textMain" onClick={closeMobileMenu}>
          <X size={20} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveTab(item.name);
              closeMobileMenu();
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
              activeTab === item.name
                ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primaryHover'
                : 'text-textMuted hover:bg-background hover:text-textMain'
            }`}
          >
            {item.icon}
            {item.name}
          </button>
        ))}
      </nav>

      {/* Bottom Area (e.g. user basic info or settings hook) */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-background cursor-pointer">
          <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-medium text-sm">PK</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-medium text-textMain">Sreenivas</span>
            <span className="text-xs text-textMuted">Pro Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
