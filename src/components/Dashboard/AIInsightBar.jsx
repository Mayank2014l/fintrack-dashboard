import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORY_EMOJI = {
  Dining: '🍔', Groceries: '🛒', Entertainment: '🎬', Transport: '🚗',
  Rent: '🏠', Utilities: '⚡', Salary: '💼', Freelance: '💻',
};

const AIInsightBar = ({ setActiveTab }) => {
  const { transactions } = useFinance();

  const insight = useMemo(() => {
    const now = new Date();
    const thisMonth = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && t.type === 'expense';
    });
    const prevMonth = transactions.filter(t => {
      const d = new Date(t.date);
      const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return d.getMonth() === prev.getMonth() && d.getFullYear() === prev.getFullYear() && t.type === 'expense';
    });

    const catThisMonth = {};
    const catPrevMonth = {};
    thisMonth.forEach(t => { catThisMonth[t.category] = (catThisMonth[t.category] || 0) + Number(t.amount); });
    prevMonth.forEach(t => { catPrevMonth[t.category] = (catPrevMonth[t.category] || 0) + Number(t.amount); });

    // Find biggest increase
    let maxIncrease = 0, topCat = '';
    Object.entries(catThisMonth).forEach(([cat, amt]) => {
      const prev = catPrevMonth[cat] || 0;
      const increase = prev > 0 ? ((amt - prev) / prev) * 100 : 0;
      if (increase > maxIncrease) { maxIncrease = increase; topCat = cat; }
    });

    if (topCat && maxIncrease > 5) {
      const emoji = CATEGORY_EMOJI[topCat] || '💸';
      return {
        text: `You've spent ${maxIncrease.toFixed(0)}% more on ${topCat} ${emoji} this month vs last. Tap to adjust budget.`,
        action: 'Budget',
        type: 'warning',
      };
    }

    const totalThisMonth = thisMonth.reduce((s, t) => s + Number(t.amount), 0);
    const totalPrev = prevMonth.reduce((s, t) => s + Number(t.amount), 0);
    if (totalPrev > 0 && totalThisMonth < totalPrev) {
      const saved = totalPrev - totalThisMonth;
      const fmt = v => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v);
      return {
        text: `Great job! You've saved ${fmt(saved)} more this month compared to last. Keep it up! 🎉`,
        action: 'Insights',
        type: 'success',
      };
    }

    return {
      text: `Your finances are looking healthy this month. Review insights to spot saving opportunities. 📊`,
      action: 'Insights',
      type: 'neutral',
    };
  }, [transactions]);

  const borderColor = insight.type === 'warning' ? 'border-warning/30' : insight.type === 'success' ? 'border-success/30' : 'border-primary/20';
  const iconColor   = insight.type === 'warning' ? 'text-warning' : insight.type === 'success' ? 'text-success' : 'text-primary';
  const bgColor     = insight.type === 'warning' ? 'bg-warning/5' : insight.type === 'success' ? 'bg-success/5' : 'bg-primary/5';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.4 }}
      className={`glass-card rounded-2xl border ${borderColor} ${bgColor} px-4 py-3 flex items-center gap-3`}
    >
      <div className={`shrink-0 rounded-full p-1.5 ${bgColor}`}>
        <Sparkles size={16} className={iconColor} />
      </div>
      <p className="flex-1 text-sm font-medium text-textMain leading-snug">{insight.text}</p>
      <button
        onClick={() => setActiveTab(insight.action)}
        className={`shrink-0 flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${iconColor} hover:bg-white/10`}
      >
        View <ArrowRight size={12} />
      </button>
    </motion.div>
  );
};

export default AIInsightBar;
