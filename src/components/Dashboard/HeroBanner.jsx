import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion } from 'framer-motion';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const HeroBanner = () => {
  const { monthFilteredTransactions, selectedMonth } = useFinance();

  const { balance, income, expense } = useMemo(() => {
    let inc = 0, exp = 0;
    monthFilteredTransactions.forEach(t => {
      if (t.type === 'income') inc += Number(t.amount);
      if (t.type === 'expense') exp += Number(t.amount);
    });
    return { balance: inc - exp, income: inc, expense: exp };
  }, [monthFilteredTransactions]);

  const fmt = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

  const now = new Date();
  const hour = now.getHours();
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;

  const { greeting, emoji } = isWeekend
    ? { greeting: 'Happy Weekend', emoji: '🎉' }
    : hour < 6    ? { greeting: 'Late Night',    emoji: '🌙' }
    : hour < 12   ? { greeting: 'Good Morning',  emoji: '🌅' }
    : hour < 17   ? { greeting: 'Good Afternoon',emoji: '☀️' }
    : hour < 20   ? { greeting: 'Good Evening',  emoji: '🌆' }
    :               { greeting: 'Good Night',    emoji: '🌙' };

  const greetLabel = selectedMonth
    ? `${MONTH_NAMES[selectedMonth.month]} ${selectedMonth.year}`
    : 'All Time';

  const savingRate = income > 0 ? (((income - expense) / income) * 100).toFixed(0) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-3xl gradient-primary p-7 text-white shadow-xl glow-primary mb-6"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 left-24 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl" />
      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 h-60 w-60 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
        <div className="flex-1">
          <p className="text-sm font-medium text-blue-200 tracking-wide">
            {emoji} {greeting}, Sreenivas
          </p>
          <h1 className="mt-1 text-lg font-medium text-white/70">{greetLabel}</h1>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-5xl font-extrabold tracking-tight leading-none">
              {fmt(balance).replace('.00', '')}
            </span>
          </div>
          <p className="mt-2 text-xs text-blue-200">
            {selectedMonth ? `Data for ${MONTH_NAMES[selectedMonth.month]} ${selectedMonth.year}` : 'All transactions combined'}
          </p>
        </div>

        <div className="flex flex-row sm:flex-col gap-3 sm:gap-4 sm:items-end">
          <div className="glass rounded-2xl px-4 py-3 text-center min-w-[100px]"
            style={{ background: 'rgba(255,255,255,0.12)' }}>
            <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider">Savings Rate</p>
            <p className="text-2xl font-extrabold mt-0.5">{savingRate}%</p>
          </div>
          <div className="glass rounded-2xl px-4 py-3 text-center min-w-[100px]"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider">Income</p>
            <p className="text-lg font-bold mt-0.5">{fmt(income)}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroBanner;
