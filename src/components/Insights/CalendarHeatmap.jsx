import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';

const CalendarHeatmap = () => {
  const { transactions } = useFinance();

  const { weeks, maxSpend, monthLabel } = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    // Get all days of current month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun

    // Build spending map per day
    const spendMap = {};
    transactions.forEach(t => {
      if (t.type !== 'expense') return;
      const d = new Date(t.date);
      if (d.getMonth() !== month || d.getFullYear() !== year) return;
      const key = d.getDate();
      spendMap[key] = (spendMap[key] || 0) + Number(t.amount);
    });

    const maxSpend = Math.max(...Object.values(spendMap), 1);

    // Build weeks array (grid)
    const cells = [];
    // Pad start
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, spend: spendMap[d] || 0 });

    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

    const monthLabel = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    return { weeks, maxSpend, monthLabel };
  }, [transactions]);

  const getColor = (spend, max) => {
    if (spend === 0) return 'bg-border/50';
    const ratio = spend / max;
    if (ratio < 0.25) return 'bg-danger/20';
    if (ratio < 0.5)  return 'bg-danger/40';
    if (ratio < 0.75) return 'bg-danger/65';
    return 'bg-danger';
  };

  const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);
  const today = new Date().getDate();

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-textMain">Spending Heatmap</h3>
          <p className="text-xs text-textMuted mt-0.5">{monthLabel} · darker = higher spend</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-textMuted">
          <span>Low</span>
          {[1,2,3,4].map(i => (
            <div key={i} className={`h-3 w-3 rounded-sm ${['bg-danger/20','bg-danger/40','bg-danger/65','bg-danger'][i-1]}`} />
          ))}
          <span>High</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[300px]">
          {/* Day labels */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-medium text-textMuted">{d}</div>
            ))}
          </div>
          {/* Cells */}
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1 mb-1">
              {week.map((cell, ci) => {
                if (!cell) return <div key={ci} />;
                const isToday = cell.day === today;
                return (
                  <div key={ci} title={cell.spend > 0 ? `${cell.day}: ${fmt(cell.spend)}` : `${cell.day}: No spend`}
                    className={`group relative flex h-7 w-full items-center justify-center rounded-md text-[10px] font-medium cursor-default transition-transform hover:scale-110
                      ${getColor(cell.spend, maxSpend)}
                      ${isToday ? 'ring-2 ring-primary ring-offset-1' : ''}
                      ${cell.spend > 0 ? 'text-white' : 'text-textMuted'}`}>
                    {cell.day}
                    {/* Tooltip */}
                    {cell.spend > 0 && (
                      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block z-10 w-max">
                        <div className="rounded-lg bg-surface border border-border px-2 py-1 text-[10px] text-textMain shadow-lg whitespace-nowrap">
                          {fmt(cell.spend)}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarHeatmap;
