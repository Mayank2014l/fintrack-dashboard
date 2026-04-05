import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { TrendingUp, PieChart, ArrowUpRight, ArrowDownRight, Activity, Sparkles, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';
import Skeleton from '../UI/Skeleton';
import { motion } from 'framer-motion';
import CalendarHeatmap from './CalendarHeatmap';

const CATEGORY_CONFIG = {
  Salary:        { emoji: '💼', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  Freelance:     { emoji: '💻', color: 'text-violet-500', bg: 'bg-violet-500/10' },
  Investments:   { emoji: '📈', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  Rent:          { emoji: '🏠', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  Groceries:     { emoji: '🛒', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  Dining:        { emoji: '🍔', color: 'text-orange-500', bg: 'bg-orange-500/10' },
  Entertainment: { emoji: '🎬', color: 'text-pink-500', bg: 'bg-pink-500/10' },
  Transport:     { emoji: '🚗', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  Utilities:     { emoji: '⚡', color: 'text-teal-500', bg: 'bg-teal-500/10' },
  Other:         { emoji: '💸', color: 'text-slate-500', bg: 'bg-slate-500/10' },
};

const InsightsView = () => {
  const { monthFilteredTransactions: transactions, isLoading } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');

    const totalExp = expenses.reduce((acc, t) => acc + Number(t.amount), 0);
    const totalInc = income.reduce((acc, t) => acc + Number(t.amount), 0);

    const catTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    const highestCat = Object.keys(catTotals).reduce((a, b) => catTotals[a] > catTotals[b] ? a : b, '');
    const highestCatAmount = highestCat ? catTotals[highestCat] : 0;
    const savingsRate = totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(1) : 0;

    const catBreakdown = Object.entries(catTotals)
      .map(([name, value]) => ({ name, value, pct: totalExp > 0 ? ((value / totalExp) * 100).toFixed(0) : 0 }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 4);

    const monthlyDataMap = {};
    transactions.forEach(t => {
      if (!t.date) return;
      const monthKey = format(parseISO(t.date), 'MMM yy');
      if (!monthlyDataMap[monthKey]) monthlyDataMap[monthKey] = { name: monthKey, income: 0, expense: 0 };
      if (t.type === 'income') monthlyDataMap[monthKey].income += Number(t.amount);
      if (t.type === 'expense') monthlyDataMap[monthKey].expense += Number(t.amount);
    });
    const monthlyData = Object.values(monthlyDataMap);

    return { highestCat, highestCatAmount, savingsRate, isPositive: savingsRate > 0, monthlyData, totalInc, totalExp, catBreakdown };
  }, [transactions]);

  const fmt = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } } };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map(i => <Skeleton key={i} className="h-44 rounded-[32px]" />)}
        </div>
        <Skeleton className="h-96 w-full rounded-[32px]" />
      </div>
    );
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <Sparkles size={26} className="text-primary animate-pulse" />
          <h1 className="text-2xl font-extrabold tracking-tight text-textMain capitalize">AI Smart Insights</h1>
        </div>
        <p className="text-sm text-textMuted font-medium max-w-2xl">Advanced neural analysis of your financial behaviors and spending vectors.</p>
      </motion.div>

      {/* Top KPI Cards */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Savings Rate Card */}
        <div className="glass-card rounded-[32px] p-7 border-white/20 dark:border-white/5 relative overflow-hidden group">
          <div className={`absolute inset-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity ${insights.isPositive ? 'bg-success' : 'bg-danger'}`} />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-5">
              <div className={`p-3 rounded-2xl ${insights.isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                <TrendingUp size={22} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-textMuted">Savings Velocity</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-4xl font-extrabold tracking-tighter ${insights.isPositive ? 'text-success' : 'text-danger'}`}>
                {insights.savingsRate}%
              </span>
            </div>
            <p className="text-[11px] font-bold text-textMuted mt-5 leading-relaxed uppercase tracking-wider">
              {insights.isPositive ? 'Outperforming average peer savings' : 'High output relative to input'}
            </p>
          </div>
        </div>

        {/* Highest Expense Card */}
        <div className="glass-card rounded-[32px] p-7 border-white/20 dark:border-white/5 group">
          <div className="flex items-center justify-between mb-5">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <PieChart size={22} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-textMuted">Peak Expense</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{CATEGORY_CONFIG[insights.highestCat]?.emoji || '💸'}</span>
            <div>
              <p className="text-lg font-bold text-textMain group-hover:text-primary transition-colors leading-tight">{insights.highestCat || 'N/A'}</p>
              <p className="text-xl font-extrabold text-danger mt-0.5 tracking-tight">{fmt(insights.highestCatAmount)}</p>
            </div>
          </div>
          <p className="text-[11px] font-bold text-textMuted mt-5 uppercase tracking-wide">
             {insights.highestCat ? `${((insights.highestCatAmount / insights.totalExp) * 100).toFixed(0)}% of total outflows` : 'Gathering data...'}
          </p>
        </div>

        {/* Financial Overview Card */}
        <div className="glass-card rounded-[32px] p-7 border-white/20 dark:border-white/5">
          <div className="flex items-center justify-between mb-5">
            <div className="p-3 rounded-2xl bg-warning/10 text-warning">
              <Activity size={22} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-textMuted">Flux Analysis</span>
          </div>
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-textMuted uppercase tracking-wider">Inflow</span>
              <span className="text-sm font-bold text-success">{fmt(insights.totalInc)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-textMuted uppercase tracking-wider">Outflow</span>
              <span className="text-sm font-bold text-danger">{fmt(insights.totalExp)}</span>
            </div>
            <div className="h-px bg-border/40 my-1" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-textMain uppercase tracking-wider">Net delta</span>
              <span className="text-base font-extrabold text-textMain">{fmt(insights.totalInc - insights.totalExp)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Category Breakdown */}
      {insights.catBreakdown.length > 0 && (
        <motion.div variants={item} className="glass-card rounded-[32px] p-8 border-white/20 dark:border-white/5">
          <h3 className="text-xs font-bold text-textMain uppercase tracking-[0.2em] mb-8">Category Distribution</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
            {insights.catBreakdown.map((cat) => {
              const cfg = CATEGORY_CONFIG[cat.name] || CATEGORY_CONFIG['Other'];
              return (
                <div key={cat.name} className="flex items-center gap-5 group">
                  <div className={`text-2xl h-12 w-12 flex items-center justify-center rounded-2xl transition-all group-hover:scale-110 shrink-0 shadow-sm ${cfg.bg}`}>
                    {cfg.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-bold text-textMain group-hover:text-primary transition-colors">{cat.name}</span>
                      <span className="text-[11px] text-textMuted font-bold tracking-tighter uppercase">{cat.pct}% · {fmt(cat.value)}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-border/30 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cat.pct}%` }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`absolute inset-y-0 left-0 rounded-full ${cat.pct > 60 ? 'bg-danger/80' : 'bg-primary'}`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Heatmap & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={item} className="glass-card rounded-[32px] p-8 border-white/20 dark:border-white/5 h-fit">
           <h3 className="text-xs font-bold text-textMain uppercase tracking-[0.2em] mb-8">Flux Density</h3>
           <CalendarHeatmap />
        </motion.div>

        <motion.div variants={item} className="glass-card rounded-[32px] p-8 border-white/20 dark:border-white/5 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <h3 className="text-xs font-black text-textMain uppercase tracking-[0.3em]">Temporal Variance</h3>
              <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Inflow vs Outflow baseline</p>
            </div>
          </div>

          <div className="flex-1 w-full min-h-[300px] relative overflow-hidden">
            {insights.monthlyData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-[10px] font-black text-textMuted uppercase tracking-widest bg-white/5 rounded-3xl border border-dashed border-white/10">
                INSUFFICIENT DATA VECTORS
              </div>
            ) : (
              <div className="absolute inset-0">
                <ResponsiveContainer width="99.9%" height="100%">
                  <BarChart data={insights.monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={8}>
                    <defs>
                      <linearGradient id="barInflow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0.6} />
                      </linearGradient>
                      <linearGradient id="barOutflow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0.6} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="rgba(128,128,128,0.1)" />
                    <XAxis 
                      dataKey="name" 
                      stroke="var(--text-muted)" 
                      fontSize={9} 
                      fontWeight={900} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={12} 
                    />
                    <YAxis 
                      stroke="var(--text-muted)" 
                      fontSize={9} 
                      fontWeight={900} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(val) => `₹${(val/1000).toFixed(0)}K`} 
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                      content={({ active, payload, label }) => {
                        if (!active || !payload?.length) return null;
                        return (
                          <div className="glass-card !bg-black/80 !backdrop-blur-xl rounded-2xl p-4 shadow-2xl border-white/10 min-w-[140px]">
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">{label}</p>
                            <div className="space-y-1.5">
                              {payload.map((p, idx) => (
                                <div key={idx} className="flex items-center justify-between gap-4">
                                  <span className="text-[10px] font-bold text-white/70 uppercase">{p.name}</span>
                                  <span className={`text-[11px] font-black ${p.name === 'Inflow' ? 'text-success' : 'text-danger'}`}>
                                    ₹{p.value.toLocaleString()}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="income" name="Inflow" fill="url(#barInflow)" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="expense" name="Outflow" fill="url(#barOutflow)" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recommendation Card */}
      <motion.div variants={item} className="rounded-[40px] border border-primary/20 bg-primary/[0.04] dark:bg-primary/[0.08] p-8 flex flex-col md:flex-row items-center gap-7 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 bg-primary/5 rounded-bl-[120px] -mr-6 -mt-6 transition-transform group-hover:scale-110" />
        <div className="rounded-[24px] bg-primary text-white p-4 shrink-0 shadow-2xl shadow-primary/30 relative z-10 animate-bounce-subtle">
          <Sparkles size={32} />
        </div>
        <div className="relative z-10 flex-1">
          <h3 className="text-xl font-black text-textMain capitalize tracking-tight">AI Neural Recommendation</h3>
          <p className="text-sm text-textMuted mt-3 leading-relaxed max-w-3xl font-medium">
            Cross-referencing your categorical spending vectors reveals a peak in <span className="font-bold text-textMain px-1.5 py-0.5 rounded-lg bg-white/50">{CATEGORY_CONFIG[insights.highestCat]?.emoji} {insights.highestCat}</span>. 
            Consolidated outflows average <span className="font-extrabold text-danger">{fmt(insights.highestCatAmount)}</span>. 
            A marginal reduction of <span className="font-extrabold text-primary">15%</span> will yield <span className="font-extrabold text-success">{fmt(insights.highestCatAmount * 0.15)}</span> in liquid savings—optimizing your capital efficiency for long-term targets.
          </p>
          <div className="mt-6 flex gap-4">
             <button className="px-6 py-2.5 rounded-2xl bg-primary text-white text-xs font-black shadow-lg shadow-primary/25 hover:scale-105 active:scale-95 transition-all">IMPLEMENT STRATEGY</button>
             <button className="px-6 py-2.5 rounded-2xl bg-white/10 text-textMuted text-xs font-black hover:text-textMain transition-all">RE-CALIBRATE</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InsightsView;
