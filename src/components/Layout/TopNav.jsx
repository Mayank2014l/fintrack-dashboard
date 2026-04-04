import React from 'react';
import { Menu, Sun, Moon, Search, Bell } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';

const TopNav = ({ onMenuClick }) => {
  const { theme, setTheme, role, setRole, searchQuery, setSearchQuery } = useFinance();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const toggleRole = () => {
    setRole(role === 'Admin' ? 'Viewer' : 'Admin');
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 transition-colors duration-200">
      
      {/* Left section: Mobile Menu & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          className="text-textMuted hover:text-textMain lg:hidden"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>

        <div className="hidden sm:flex max-w-sm flex-1 items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 focus-within:border-primary transition-colors">
          <Search size={18} className="text-textMuted" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-textMain outline-none placeholder:text-textMuted"
          />
        </div>
      </div>

      {/* Right section: Role, Theme, Notifications */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        {/* Role Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-textMuted hidden sm:block">Role:</span>
          <button
            onClick={toggleRole}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors
              ${role === 'Admin' 
                ? 'bg-danger/10 text-danger border border-danger/20' 
                : 'bg-primary/10 text-primary border border-primary/20'}`}
          >
            {role}
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-textMuted hover:bg-background hover:text-textMain transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <button className="relative rounded-full p-2 text-textMuted hover:bg-background hover:text-textMain transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger"></span>
        </button>
      </div>
    </header>
  );
};

export default TopNav;
