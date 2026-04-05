import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFinance } from '../../hooks/useFinance';
import Skeleton from '../UI/Skeleton';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

const CategoryPieChart = () => {
  const { monthFilteredTransactions: transactions, isLoading } = useFinance();
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const data = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    return Object.keys(categoryTotals)
      .map(key => ({ name: key, value: categoryTotals[key] }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const totalSpend = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);

  const onPieEnter = (_, index) => setActiveIndex(index);
  const onPieLeave = () => setActiveIndex(-1);

  const fmt = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="h-full w-full flex flex-col relative">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h3 className="text-xs font-black text-textMain uppercase tracking-[0.3em]">Capital Allocation</h3>
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Spectral Category Breakdown</p>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-[300px] w-full rounded-2xl" />
      ) : data.length === 0 ? (
        <div className="h-[300px] flex items-center justify-center text-textMuted text-[10px] font-black uppercase tracking-widest bg-white/5 rounded-3xl border border-dashed border-white/10">
          No Activity Detected
        </div>
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row items-center gap-8 min-h-[300px]">
          {/* Main Chart with Central Info */}
          <div className="relative w-full lg:w-1/2 aspect-square max-w-[240px] shrink-0">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                {activeIndex === -1 ? 'Total Exposure' : data[activeIndex].name}
              </span>
              <span className="text-2xl font-black text-textMain tracking-tighter mt-1">
                {fmt(activeIndex === -1 ? totalSpend : data[activeIndex].value)}
              </span>
              {activeIndex !== -1 && (
                <span className="text-[10px] font-black text-primary uppercase mt-1 animate-in fade-in slide-in-from-bottom-1">
                  {((data[activeIndex].value / totalSpend) * 100).toFixed(1)}% Yield
                </span>
              )}
            </div>

            <div className="absolute inset-0 overflow-hidden">
              <ResponsiveContainer width="99.9%" height="100%">
                <PieChart>
                  <Pie
                    activeIndex={activeIndex}
                    data={data}
                    innerRadius={75}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                    onMouseEnter={onPieEnter}
                    onMouseLeave={onPieLeave}
                  >
                    {data.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        cornerRadius={6}
                        style={{
                          filter: activeIndex === index ? `drop-shadow(0 0 12px ${COLORS[index % COLORS.length]})` : 'none',
                          opacity: activeIndex === -1 || activeIndex === index ? 1 : 0.35,
                          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={() => null} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Custom Bento Legend */}
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
            {data.slice(0, 6).map((cat, idx) => (
              <div 
                key={cat.name}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(-1)}
                className={`group flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                  activeIndex === idx 
                    ? 'bg-white/10 border-white/20 translate-x-1 shadow-lg' 
                    : 'bg-white/5 border-white/5 hover:bg-white/8'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div 
                    className="h-2 w-2 rounded-full shrink-0 shadow-sm" 
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }} 
                  />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-textMain uppercase tracking-tight truncate">{cat.name}</span>
                    <span className="text-[9px] font-bold text-textMuted uppercase">{((cat.value / totalSpend) * 100).toFixed(0)}% Weight</span>
                  </div>
                </div>
                <div className="text-right pl-2">
                  <span className="text-[11px] font-black text-textMain tracking-tighter">{fmt(cat.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPieChart;
