import React from 'react';
import { useFinance } from '../../hooks/useFinance';
import { ArrowUpRight, ArrowDownRight, Coffee, ShoppingCart, Home, Zap, Play, Car, Utensils, DollarSign, Briefcase, TrendingUp, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORY_CONFIG = {
  Salary:        { bg: 'bg-emerald-100 dark:bg-emerald-900/30',  text: 'text-emerald-600 dark:text-emerald-400', icon: <DollarSign size={16} /> },
  Freelance:     { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-600 dark:text-violet-400', icon: <Briefcase size={16} /> },
  Investments:   { bg: 'bg-cyan-100 dark:bg-cyan-900/30',     text: 'text-cyan-600 dark:text-cyan-400', icon: <TrendingUp size={16} /> },
  Rent:          { bg: 'bg-rose-100 dark:bg-rose-900/30',     text: 'text-rose-600 dark:text-rose-400', icon: <Home size={16} /> },
  Groceries:     { bg: 'bg-amber-100 dark:bg-amber-900/30',   text: 'text-amber-600 dark:text-amber-400', icon: <ShoppingCart size={16} /> },
  Dining:        { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400', icon: <Utensils size={16} /> },
  Entertainment: { bg: 'bg-pink-100 dark:bg-pink-900/30',    text: 'text-pink-600 dark:text-pink-400', icon: <Play size={16} /> },
  Transport:     { bg: 'bg-blue-100 dark:bg-blue-900/30',     text: 'text-blue-600 dark:text-blue-400', icon: <Car size={16} /> },
  Utilities:     { bg: 'bg-teal-100 dark:bg-teal-900/30',     text: 'text-teal-600 dark:text-teal-400', icon: <Zap size={16} /> },
  Other:         { bg: 'bg-slate-100 dark:bg-slate-800',       text: 'text-slate-600 dark:text-slate-400', icon: <MoreHorizontal size={16} /> },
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
    <div className="glass-card rounded-2xl p-6 flex flex-col h-full bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent border-white/20 dark:border-white/5 shadow-2xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-textMain uppercase tracking-[0.2em]">Recent Activity</h3>
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-wider mt-0.5">Last {recent.length} actions</p>
        </div>
        <div className="p-2 rounded-xl bg-background border border-border/50 text-textMuted cursor-pointer hover:text-primary hover:border-primary/30 transition-all">
          <MoreHorizontal size={14} />
        </div>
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
              const cfg = CATEGORY_CONFIG[tx.category] || CATEGORY_CONFIG['Other'];
              return (
                <motion.div 
                  variants={item} 
                  key={tx.id} 
                  className="flex items-center gap-4 pl-1 group cursor-pointer hover:translate-x-1 transition-transform"
                >
                  {/* Timeline dot with icon */}
                  <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all shadow-sm ring-4 ring-background/50 dark:ring-white/5 ${cfg.bg} ${cfg.text} group-hover:scale-110 group-hover:shadow-md`}>
                    {cfg.icon}
                  </div>

                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex flex-col">
                        <p className="text-sm font-bold text-textMain truncate leading-none group-hover:text-primary transition-colors">{tx.description}</p>
                        <div className="flex items-center gap-1.5 mt-1.5">
                           <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md ${cfg.bg} ${cfg.text}`}>{tx.category}</span>
                           <span className="text-[10px] text-textMuted font-medium italic">{formatDate(tx.date)}</span>
                        </div>
                      </div>
                      <span className={`text-sm font-bold shrink-0 flex flex-col items-end ${tx.type === 'income' ? 'text-success' : 'text-textMain'}`}>
                        <div className="flex items-center gap-0.5">
                           <span className="text-[10px] opacity-40 font-mono">INR</span> {fmt(tx.amount)}
                        </div>
                        <span className={`text-[9px] font-bold uppercase tracking-tighter ${tx.type === 'income' ? 'text-success/60' : 'text-danger/60'}`}>
                           {tx.type === 'income' ? 'Credit' : 'Debit'}
                        </span>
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
