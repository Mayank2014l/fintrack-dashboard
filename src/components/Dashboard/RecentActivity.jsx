import React from 'react';
import { useFinance } from '../../hooks/useFinance';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORY_COLORS = {
  Salary:        { bg: 'bg-indigo-100 dark:bg-indigo-900/30',  text: 'text-indigo-600 dark:text-indigo-400' },
  Freelance:     { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-600 dark:text-violet-400' },
  Investments:   { bg: 'bg-cyan-100 dark:bg-cyan-900/30',     text: 'text-cyan-600 dark:text-cyan-400' },
  Rent:          { bg: 'bg-rose-100 dark:bg-rose-900/30',     text: 'text-rose-600 dark:text-rose-400' },
  Groceries:     { bg: 'bg-amber-100 dark:bg-amber-900/30',   text: 'text-amber-600 dark:text-amber-400' },
  Dining:        { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400' },
  Entertainment: { bg: 'bg-pink-100 dark:bg-pink-900/30',    text: 'text-pink-600 dark:text-pink-400' },
  Transport:     { bg: 'bg-blue-100 dark:bg-blue-900/30',     text: 'text-blue-600 dark:text-blue-400' },
  Utilities:     { bg: 'bg-teal-100 dark:bg-teal-900/30',     text: 'text-teal-600 dark:text-teal-400' },
  Other:         { bg: 'bg-slate-100 dark:bg-slate-800',       text: 'text-slate-600 dark:text-slate-400' },
};

const RecentActivity = () => {
  const { monthFilteredTransactions } = useFinance();
  const recent = [...monthFilteredTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const fmt = (val) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
  const item      = { hidden: { opacity: 0, x: 12 }, show: { opacity: 1, x: 0 } };

  return (
    <div className="gradient-border rounded-2xl border border-border bg-surface p-6 shadow-sm h-full flex flex-col">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-textMain">Recent Activity</h3>
        <p className="text-xs text-textMuted mt-0.5">Last {recent.length} transactions</p>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center py-6">
          <span className="text-4xl mb-2">🧾</span>
          <p className="text-sm font-medium text-textMuted">No activity this period</p>
        </div>
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="relative flex-1">
          {/* Vertical timeline line */}
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />

          <div className="space-y-4">
            {recent.map((tx, i) => {
              const colors = CATEGORY_COLORS[tx.category] || CATEGORY_COLORS['Other'];
              return (
                <motion.div variants={item} key={tx.id} className="flex items-start gap-3 pl-1 group">
                  {/* Timeline dot */}
                  <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ring-2 ring-surface ${colors.bg} ${colors.text}`}>
                    {tx.category.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-textMain truncate leading-tight">{tx.description}</p>
                        <p className="text-xs text-textMuted mt-0.5">{tx.category} · {formatDate(tx.date)}</p>
                      </div>
                      <span className={`text-sm font-bold shrink-0 flex items-center gap-0.5 ${tx.type === 'income' ? 'text-success' : 'text-danger'}`}>
                        {tx.type === 'income' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                        {fmt(tx.amount)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RecentActivity;
