import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, CreditCard } from 'lucide-react';

const SummaryCards = () => {
  const { transactions } = useFinance();

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let inc = 0, exp = 0;
    transactions.forEach(t => {
      if (t.type === 'income') inc += Number(t.amount);
      if (t.type === 'expense') exp += Number(t.amount);
    });
    return { totalIncome: inc, totalExpense: exp, balance: inc - exp };
  }, [transactions]);

  const cards = [
    {
      title: 'Current Balance',
      amount: balance,
      icon: <Wallet size={24} className="text-primary" />,
      trend: '+2.5%',
      trendUp: true,
      bgIcon: 'bg-primary/10'
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: <ArrowUpRight size={24} className="text-success" />,
      trend: '+12%',
      trendUp: true,
      bgIcon: 'bg-success/10'
    },
    {
      title: 'Total Expenses',
      amount: totalExpense,
      icon: <ArrowDownRight size={24} className="text-danger" />,
      trend: '-4%',
      trendUp: false,
      bgIcon: 'bg-danger/10'
    }
  ];

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
      {cards.map((card, idx) => (
        <div key={idx} className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-textMuted">{card.title}</h3>
            <div className={`p-2 rounded-lg ${card.bgIcon}`}>
              {card.icon}
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-textMain">{formatCurrency(card.amount)}</span>
            <span className={`text-xs font-semibold ${card.trendUp ? 'text-success' : 'text-danger'} flex items-center`}>
              {card.trendUp ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
              {card.trend}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
