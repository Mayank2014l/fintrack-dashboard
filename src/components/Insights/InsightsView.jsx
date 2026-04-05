import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { TrendingUp, PieChart, Lightbulb, ArrowUpRight, ArrowDownRight, Zap, Target, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';
import Skeleton from '../UI/Skeleton';
import { motion } from 'framer-motion';
import CalendarHeatmap from './CalendarHeatmap';

const CATEGORY_EMOJI = {
  Salary: '💼', Freelance: '💻', Investments: '📈', Other: '💰',
  Rent: '🏠', Groceries: '🛒', Dining: '🍔', Entertainment: '🎬',
  Transport: '🚗', Utilities: '⚡',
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

    // Category breakdown sorted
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

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 280, damping: 22 } } };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-44 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1,2,3].map(i => <Skeleton key={i} className="h-36 rounded-2xl" />)}
        </div>
        <Skeleton className="h-80 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">

      {/* Header */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Smart Insights</h1>
        <p className="text-sm text-textMuted mt-1">Your financial activity at a glance</p>
      </motion.div>

      {/* Top KPI Cards Row */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Savings Rate */}
        <div className={`card-hover rounded-2xl ${insights.isPositive ? 'gradient-success' : 'gradient-danger'} p-5 text-white shadow-sm`}>
          <div className="flex items-start justify-between mb-3">
            <div className="rounded-xl bg-white/20 p-2"><TrendingUp size={20} /></div>
            <span className="text-xs font-semibold bg-white/20 rounded-full px-2 py-1">Savings Rate</span>
          </div>
          <p className="text-4xl font-extrabold">{insights.savingsRate}%</p>
          <p className="text-sm text-white/70 mt-1">
            {insights.isPositive ? 'You\'re saving well this month!' : 'Spending exceeded income'}
          </p>
        </div>

        {/* Top Category */}
        <div className="card-hover rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start justify-between mb-3">
            <div className="rounded-xl bg-primary/10 p-2 text-primary"><PieChart size={20} /></div>
            <span className="text-xs font-semibold bg-border text-textMuted rounded-full px-2 py-1">Top Spend</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{CATEGORY_EMOJI[insights.highestCat] || '💸'}</span>
            <p className="text-xl font-bold text-textMain">{insights.highestCat || 'N/A'}</p>
          </div>
          <p className="text-base font-semibold text-danger mt-1">{fmt(insights.highestCatAmount)}</p>
          <p className="text-xs text-textMuted mt-0.5">Largest expense category</p>
        </div>

        {/* Total Overview */}
        <div className="card-hover rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start justify-between mb-3">
            <div className="rounded-xl bg-warning/10 p-2 text-warning"><Activity size={20} /></div>
            <span className="text-xs font-semibold bg-border text-textMuted rounded-full px-2 py-1">Overview</span>
          </div>
          <div className="space-y-2 mt-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-textMuted"><ArrowUpRight size={14} className="text-success"/>Income</span>
              <span className="font-semibold text-success">{fmt(insights.totalInc)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-textMuted"><ArrowDownRight size={14} className="text-danger"/>Expense</span>
              <span className="font-semibold text-danger">{fmt(insights.totalExp)}</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-textMuted"><Target size={14} className="text-primary"/>Net</span>
              <span className="font-bold text-textMain">{fmt(insights.totalInc - insights.totalExp)}</span>
            </div>
          </div>
        </div>

      </motion.div>

      {/* Category Breakdown */}
      {insights.catBreakdown.length > 0 && (
        <motion.div variants={item} className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="text-base font-semibold text-textMain mb-4">Expense Breakdown</h3>
          <div className="space-y-3">
            {insights.catBreakdown.map((cat) => (
              <div key={cat.name} className="flex items-center gap-3">
                <span className="text-xl w-7 text-center">{CATEGORY_EMOJI[cat.name] || '💸'}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-textMain">{cat.name}</span>
                    <span className="text-textMuted">{cat.pct}% · {fmt(cat.value)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.pct}%` }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full gradient-danger"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Calendar Heatmap */}
      <motion.div variants={item}>
        <CalendarHeatmap />
      </motion.div>

      {/* Monthly Bar Chart */}
      <motion.div variants={item} className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="text-base font-semibold text-textMain mb-1">Monthly Comparison</h3>
        <p className="text-xs text-textMuted mb-4">Income vs Expenses over time</p>
        <div className="h-72 w-full">
          {insights.monthlyData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-textMuted">No data available</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights.monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${(val/1000).toFixed(0)}k`} />
                <Tooltip
                  cursor={{ fill: 'var(--background)' }}
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-main)', borderRadius: '10px' }}
                  formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, '']}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[5, 5, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

      {/* Recommendation Card */}
      <motion.div variants={item} className="rounded-2xl border border-warning/30 bg-warning/5 dark:bg-warning/10 p-5 flex items-start gap-4">
        <div className="rounded-xl bg-warning/10 p-2 text-warning shrink-0"><Lightbulb size={22} /></div>
        <div>
          <h3 className="font-semibold text-textMain">Recommendation</h3>
          <p className="text-sm text-textMuted mt-1">
            Your highest spending is on <strong className="text-textMain">{CATEGORY_EMOJI[insights.highestCat]} {insights.highestCat}</strong> at <strong className="text-danger">{fmt(insights.highestCatAmount)}</strong>.
            Trimming this by just 15% could add <strong className="text-success">{fmt(insights.highestCatAmount * 0.15)}</strong> back into your savings every month!
          </p>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default InsightsView;
