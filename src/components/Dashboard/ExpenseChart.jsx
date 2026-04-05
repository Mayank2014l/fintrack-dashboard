import React, { useMemo, useState, useCallback } from 'react';
import { useFinance } from '../../hooks/useFinance';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { format, subDays } from 'date-fns';
import { Sparkles } from 'lucide-react';

// ─── Glowing dot ─────────────────────────────────────────────────────────────
const GlowDot = ({ cx, cy, stroke, fill }) => {
  if (cx == null || cy == null) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={9}  fill={stroke} opacity={0.12} />
      <circle cx={cx} cy={cy} r={5}  fill={stroke} opacity={0.35} />
      <circle cx={cx} cy={cy} r={2.5} fill={fill || stroke} />
    </g>
  );
};

// ─── Glass tooltip ────────────────────────────────────────────────────────────
const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const fmt = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);
  return (
    <div style={{
      background: 'rgba(7,10,19,0.85)',
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '14px', padding: '12px 16px',
      boxShadow: 'inset 1px 1px 0 rgba(255,255,255,0.10), 0 12px 40px rgba(0,0,0,0.55)',
      minWidth: '150px',
    }}>
      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.04em' }}>
        {label}
      </p>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', marginBottom: '4px' }}>
          <span style={{ fontSize: '12px', color: p.color, fontWeight: 700 }}>{p.name}</span>
          <span style={{ fontSize: '12px', color: '#e8edf5', fontWeight: 800, fontFamily: 'Satoshi, sans-serif' }}>
            {fmt(p.value)}
          </span>
        </div>
      ))}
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
      return { date: key, display: format(date, 'dd MMM'), income: 0, expense: 0 };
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

  // What-if projected data: reduce expense by savingsPct %
  const projectedData = useMemo(() =>
    data.map(d => ({ ...d, projected: d.expense > 0 ? Math.round(d.expense * (1 - savingsPct / 100)) : 0 })),
  [data, savingsPct]);

  const totalSaved = useMemo(() => {
    if (savingsPct === 0) return 0;
    return data.reduce((s, d) => s + (d.expense - Math.round(d.expense * (1 - savingsPct / 100))), 0);
  }, [data, savingsPct]);

  const fmt = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

  if (isLoading) return <div className="h-72 w-full shimmer" />;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-base font-bold text-textMain">Where your money went</h3>
        <p className="text-xs text-textMuted mt-0.5">Last 7 days · income vs expenses</p>
      </div>

      {/* Chart */}
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={projectedData} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="incG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#34d399" stopOpacity={0.55}/>
                <stop offset="100%" stopColor="#34d399" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="expG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#fb7185" stopOpacity={0.55}/>
                <stop offset="100%" stopColor="#fb7185" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="proG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#fbbf24" stopOpacity={0.40}/>
                <stop offset="100%" stopColor="#fbbf24" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis dataKey="display" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false}
              tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<GlassTooltip />} />
            <Area type="monotone" dataKey="income" name="Income"
              stroke="#34d399" strokeWidth={2.5} fill="url(#incG)"
              dot={<GlowDot fill="#34d399" />} activeDot={{ r: 6 }} />
            <Area type="monotone" dataKey="expense" name="Expense"
              stroke="#fb7185" strokeWidth={2.5} fill="url(#expG)"
              dot={<GlowDot fill="#fb7185" />} activeDot={{ r: 6 }} />
            {savingsPct > 0 && (
              <Area type="monotone" dataKey="projected" name="Projected"
                stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 4" fill="url(#proG)"
                dot={false} activeDot={{ r: 5 }} />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── What-if Slider ─────────────────────────────────────────── */}
      <div className="rounded-2xl border border-border bg-background/50 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-warning" />
            <p className="text-sm font-bold text-textMain">What-if Simulator</p>
          </div>
          {savingsPct > 0 ? (
            <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full">
              Save {fmt(totalSaved)} / week 💰
            </span>
          ) : (
            <span className="text-xs text-textMuted">Drag slider to simulate</span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-textMuted w-28 shrink-0">
            If I cut expense by
          </span>
          <input
            type="range" min={0} max={50} step={5} value={savingsPct}
            onChange={e => setSavingsPct(Number(e.target.value))}
            className="whatif-slider flex-1"
          />
          <span className="w-10 shrink-0 text-right text-sm font-extrabold"
            style={{ color: savingsPct > 0 ? 'var(--warning)' : 'var(--text-muted)' }}>
            {savingsPct}%
          </span>
        </div>

        <div className="flex gap-4 text-xs text-textMuted">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-5 rounded-full" style={{ background: '#fb7185' }} /> Actual
          </span>
          {savingsPct > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-5 rounded-full border border-dashed border-warning bg-warning/20" /> Projected
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseChart;
