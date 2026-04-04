import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../hooks/useFinance';
import { format, parseISO, subDays } from 'date-fns';

const ExpenseChart = () => {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    // Generate last 7 days including today
    const last7Days = Array.from({length: 7}, (_, i) => {
      const d = subDays(new Date(), 6 - i);
      return {
        dateStr: format(d, 'yyyy-MM-dd'),
        display: format(d, 'MMM dd'),
        income: 0,
        expense: 0
      };
    });

    transactions.forEach(t => {
      if(!t.date) return;
      const tDate = format(parseISO(t.date), 'yyyy-MM-dd');
      const dayData = last7Days.find(d => d.dateStr === tDate);
      if (dayData) {
        if (t.type === 'income') dayData.income += Number(t.amount);
        if (t.type === 'expense') dayData.expense += Number(t.amount);
      }
    });

    return last7Days;
  }, [transactions]);

  return (
    <div className="h-72 w-full flex flex-col">
      <h3 className="mb-4 text-base font-semibold text-textMain">Income vs Expenses (Last 7 Days)</h3>
      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis dataKey="display" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-main)', borderRadius: '8px' }}
              itemStyle={{ fontWeight: 500 }}
            />
            <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} name="Income" />
            <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} name="Expense" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;
