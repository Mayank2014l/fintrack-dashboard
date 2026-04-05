import React, { useMemo, useState, useCallback } from 'react';
import { useFinance } from '../../hooks/useFinance';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { format, subDays } from 'date-fns';
import { Sparkles } from 'lucide-react';

// ─── Glowing dot ─────────────────────────────────────────────────────────────
const GlowDot = ({ cx, cy, stroke }) => {
  if (cx == null || cy == null) return null;
  return (
    <g>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <circle cx={cx} cy={cy} r={8} fill={stroke} opacity={0.15} filter="url(#glow)" />
      <circle cx={cx} cy={cy} r={4} fill={stroke} />
      <circle cx={cx} cy={cy} r={2} fill="white" />
    </g>
  );
};

// ─── Glass tooltip ────────────────────────────────────────────────────────────
const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const fmt = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);
  
  return (
    <div className="glass-card !border-white/20 !bg-black/80 !backdrop-blur-2xl rounded-2xl p-4 shadow-2xl min-w-[180px] pointer-events-none">
      <div className="flex items-center justify-between gap-4 mb-3 border-b border-white/10 pb-2">
        <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{label}</p>
        <Sparkles size={12} className="text-primary/60" />
      </div>
      <div className="space-y-2.5">
        {payload.map((p, idx) => {
          const isExp = p.name.toLowerCase().includes('expense');
          return (
            <div key={idx} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-tighter">{p.name}</span>
              </div>
              <span className={`text-sm font-black tracking-tighter ${isExp ? 'text-white' : 'text-success'}`}>
                {fmt(p.value)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ExpenseChart = () => {
  const { monthFilteredTransactions: transactions, isLoading } = useFinance();
  const [savingsPct, setSavingsPct] = useState(0);

  const data = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), 6 - i);
      const key  = format(date, 'yyyy-MM-dd');
      return { 
        date: key, 
        display: format(date, 'EEE').toUpperCase(), 
        fullDate: format(date, 'dd MMM'),
        income: 0, 
        expense: 0 
      };
    });
    transactions.forEach(t => {
      if (!t.date) return;
      const tKey = t.date.split('T')[0];
      const day  = days.find(d => d.date === tKey);
      if (!day) return;
      if (t.type === 'income')  day.income  += Number(t.amount);
      if (t.type === 'expense') day.expense += Number(t.amount);
    });
    return days;
  }, [transactions]);

  const projectedData = useMemo(() =>
    data.map(d => ({ ...d, projected: d.expense > 0 ? Math.round(d.expense * (1 - savingsPct / 100)) : 0 })),
  [data, savingsPct]);

  const totalSaved = useMemo(() => {
    if (savingsPct === 0) return 0;
    return data.reduce((s, d) => s + (d.expense - Math.round(d.expense * (1 - savingsPct / 100))), 0);
  }, [data, savingsPct]);

  const avgSpending = useMemo(() => {
    const sum = data.reduce((s, d) => s + d.expense, 0);
    return sum / data.length;
  }, [data]);

  const fmt = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

  if (isLoading) return <div className="h-full w-full shimmer rounded-3xl" />;

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-xs font-black text-textMain uppercase tracking-[0.3em]">Capital Flow Vectors</h3>
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">L-7 Day Inflow / Outflow Audit</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
             <div className="h-2 w-2 rounded-full bg-success shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
             <span className="text-[9px] font-black text-textMuted tracking-tighter uppercase">Realtime Sync</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full relative min-h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveContainer width="99.9%" height="100%">
            <AreaChart data={projectedData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {/* Dynamic Primary Gradient */}
                <linearGradient id="flowIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="60%"  stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                {/* Dynamic Danger Gradient */}
                <linearGradient id="flowExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#fb7185" stopOpacity={0.5}/>
                  <stop offset="70%"  stopColor="#fb7185" stopOpacity={0.1}/>
                  <stop offset="100%" stopColor="#fb7185" stopOpacity={0}/>
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="rgba(128,128,128,0.15)" />
              
              <XAxis 
                dataKey="display" 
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
                tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} 
              />
              
              <Tooltip 
                content={<GlassTooltip />} 
                cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
              />

              <ReferenceLine 
                y={avgSpending} 
                stroke="#6366f1" 
                strokeDasharray="3 3" 
                opacity={0.3}
                label={{ position: 'right', value: 'AVG', fill: '#6366f1', fontSize: 8, fontWeight: 900 }} 
              />

              <Area 
                type="monotone" 
                dataKey="income" 
                name="Inflow"
                stroke="#3b82f6" 
                strokeWidth={3} 
                fill="url(#flowIncome)"
                dot={false}
                activeDot={<GlowDot stroke="#3b82f6" />} 
              />
              
              <Area 
                type="monotone" 
                dataKey="expense" 
                name="Outflow"
                stroke="#fb7185" 
                strokeWidth={3} 
                fill="url(#flowExpense)"
                dot={false}
                activeDot={<GlowDot stroke="#fb7185" />} 
              />

              {savingsPct > 0 && (
                <Area 
                  type="monotone" 
                  dataKey="projected" 
                  name="Projected"
                  stroke="#fbbf24" 
                  strokeWidth={2} 
                  strokeDasharray="5 5"
                  fill="transparent"
                  dot={false} 
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Simulator Interface */}
      <div className="glass-card !bg-white/5 rounded-3xl p-5 border-white/10 group mt-auto shadow-inner">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-warning/20 p-2 rounded-xl text-warning animate-pulse">
               <Sparkles size={14} />
            </div>
            <span className="text-[10px] font-black text-textMain uppercase tracking-[0.2em]">Flux Simulator</span>
          </div>
          <div className="h-6 w-px bg-white/10" />
          {savingsPct > 0 ? (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-success/10 rounded-full border border-success/20">
              <span className="text-[10px] font-black text-success uppercase leading-none">Potential Save: {fmt(totalSaved)}</span>
            </div>
          ) : (
             <span className="text-[9px] font-bold text-textMuted uppercase opacity-60">Linear Projection Active</span>
          )}
        </div>

        <div className="flex items-center gap-6">
          <input
            type="range" min={0} max={50} step={5} value={savingsPct}
            onChange={e => setSavingsPct(Number(e.target.value))}
            className="flex-1 accent-primary h-1.5 cursor-pointer rounded-full"
          />
          <div className="min-w-[40px] text-right">
            <span className="text-sm font-black text-primary font-mono tracking-tighter">{savingsPct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseChart;
