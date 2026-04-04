import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { TrendingUp, AlertTriangle, Lightbulb, PieChart } from 'lucide-react';

const InsightsView = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');
    
    // Total income and expense
    const totalExp = expenses.reduce((acc, t) => acc + Number(t.amount), 0);
    const totalInc = income.reduce((acc, t) => acc + Number(t.amount), 0);

    // Highest spending category
    const catTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});
    const highestCat = Object.keys(catTotals).reduce((a, b) => catTotals[a] > catTotals[b] ? a : b, '');
    const highestCatAmount = highestCat ? catTotals[highestCat] : 0;

    // Savings rate
    const savingsRate = totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(1) : 0;

    return {
      highestCat,
      highestCatAmount,
      savingsRate,
      isPositive: savingsRate > 0
    };
  }, [transactions]);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Smart Insights</h1>
        <p className="text-sm text-textMuted mt-1">AI-driven analysis of your financial habits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Savings Rate Card */}
        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm flex flex-col items-center text-center">
          <div className={`p-4 rounded-full mb-4 ${insights.isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
            <TrendingUp size={32} />
          </div>
          <h2 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-2">Savings Rate</h2>
          <div className="text-4xl font-bold text-textMain mb-2">{insights.savingsRate}%</div>
          <p className="text-sm text-textMuted">
            {insights.isPositive 
              ? "Great job! You're spending less than you earn." 
              : "Warning: You are spending more than your income."}
          </p>
        </div>

        {/* Highest Category Card */}
        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm flex flex-col items-center text-center">
          <div className="p-4 rounded-full mb-4 bg-primary/10 text-primary">
            <PieChart size={32} />
          </div>
          <h2 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-2">Top Spending Category</h2>
          <div className="text-3xl font-bold text-textMain mb-2">{insights.highestCat || 'N/A'}</div>
          <div className="text-primary font-semibold">${insights.highestCatAmount.toLocaleString()}</div>
          <p className="text-sm text-textMuted mt-2">
            Consider setting a budget limit for {insights.highestCat || 'this category'} to improve your savings.
          </p>
        </div>

      </div>

      <div className="rounded-xl border border-border bg-[#fffbeb] dark:bg-[#453600]/20 p-6 flex items-start gap-4">
        <Lightbulb className="text-warning shrink-0" size={24} />
        <div>
          <h3 className="font-semibold text-textMain text-base">Recommendation</h3>
          <p className="text-sm text-textMuted mt-1">
            We noticed most of your transactions are in <strong>{insights.highestCat || 'various'}</strong> category. 
            Reducing these expenses by just 10% could increase your monthly savings margin significantly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
