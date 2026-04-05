import React, { useRef, useState, useEffect } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { CalendarDays, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MonthPicker = () => {
  const { availableMonths, selectedMonth, setSelectedMonth } = useFinance();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const label = selectedMonth
    ? `${MONTH_NAMES[selectedMonth.month]} ${selectedMonth.year}`
    : 'All Time';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
          selectedMonth
            ? 'border-primary bg-primary/10 text-primary'
            : 'border-border bg-surface text-textMuted hover:text-textMain hover:bg-background'
        }`}
      >
        <CalendarDays size={14} />
        <span>{label}</span>
        {selectedMonth ? (
          <span
            onClick={(e) => { e.stopPropagation(); setSelectedMonth(null); setOpen(false); }}
            className="ml-1 rounded-full hover:text-danger transition-colors"
          >
            <X size={12} />
          </span>
        ) : (
          <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 z-50 w-52 rounded-2xl border border-border bg-surface shadow-xl overflow-hidden"
          >
            <div className="border-b border-border bg-background/60 px-4 py-2.5">
              <p className="text-xs font-semibold text-textMuted uppercase tracking-wider">Filter by Month</p>
            </div>

            {/* All Time option */}
            <button
              onClick={() => { setSelectedMonth(null); setOpen(false); }}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-background ${
                !selectedMonth ? 'font-semibold text-primary' : 'text-textMain'
              }`}
            >
              All Time
              {!selectedMonth && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
            </button>

            <div className="border-t border-border/50" />

            {/* Month options */}
            <div className="max-h-48 overflow-y-auto">
              {availableMonths.map((m) => {
                const isActive = selectedMonth?.key === m.key;
                return (
                  <button
                    key={m.key}
                    onClick={() => { setSelectedMonth(m); setOpen(false); }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-background ${
                      isActive ? 'font-semibold text-primary bg-primary/5' : 'text-textMain'
                    }`}
                  >
                    <span>{MONTH_NAMES[m.month]} {m.year}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MonthPicker;
