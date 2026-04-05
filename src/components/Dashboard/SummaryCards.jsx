import React, { useMemo, useRef } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';

// ─── Magnetic wrapper ─────────────────────────────────────────────────────────
const Magnetic = ({ children, strength = 0.28 }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width  / 2) * strength;
    const y = (e.clientY - top  - height / 2) * strength;
    ref.current.style.transform = `translate(${x}px,${y}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.25s cubic-bezier(0.23,1,0.32,1)' }}>
      {children}
    </div>
  );
};

// ─── Amount display with decimal in low opacity ───────────────────────────────
const Amount = ({ value, className = '', size = '3xl' }) => {
  const absVal = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(absVal);
  return (
    <span className={`font-extrabold tracking-tight text-${size} ${className}`}>
      {formatted}
      <span className="opacity-35 font-medium" style={{ fontSize: '55%' }}>.00</span>
    </span>
  );
};

// ─── Animated amount (count-up + decimal) ─────────────────────────────────────
const AnimatedAmount = ({ value, className = '', size = '3xl' }) => {
  const count = useCountUp(value, 1400);
  return <Amount value={count} className={className} size={size} />;
};

// ─── Single card ──────────────────────────────────────────────────────────────
const Card = ({ card, index }) => {
  const item = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22, delay: index * 0.09 } }
  };

  const hoverClass = card.trendUp ? 'hover-glow-success' : 'hover-glow-danger';

  return (
    <motion.div variants={item}
      className={`${hoverClass} glass-card rounded-2xl p-6 squish cursor-default`}>
      <div className="flex items-start justify-between mb-4">
        <Magnetic>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.bgAccent} ${card.accentColor}`}>
            {card.icon}
          </div>
        </Magnetic>
        <span className={`flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-bold ${
          card.trendUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
        }`}>
          {card.trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {card.trend}
        </span>
      </div>
      <p className="text-xs font-semibold uppercase tracking-widest text-textMuted mb-1">{card.title}</p>
      <AnimatedAmount value={card.amount} size="3xl" className="text-textMain" />
      <p className="text-xs mt-2 text-textMuted">{card.subtext}</p>
    </motion.div>
  );
};

// ─── Summary Cards ─────────────────────────────────────────────────────────────
const SummaryCards = () => {
  const { monthFilteredTransactions, isLoading } = useFinance();

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let inc = 0, exp = 0;
    monthFilteredTransactions.forEach(t => {
      if (t.type === 'income') inc += Number(t.amount);
      if (t.type === 'expense') exp += Number(t.amount);
    });
    return { totalIncome: inc, totalExpense: exp, balance: inc - exp };
  }, [monthFilteredTransactions]);

  const cards = [
    { title: 'Total Income', amount: totalIncome, subtext: 'This period', icon: <TrendingUp size={20}/>, trend: '+12.4%', trendUp: true, accentColor: 'text-success', bgAccent: 'bg-success/10' },
    { title: 'Total Expenses', amount: totalExpense, subtext: 'This period', icon: <TrendingDown size={20}/>, trend: '-4.1%', trendUp: false, accentColor: 'text-danger', bgAccent: 'bg-danger/10' },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[1,2].map(i => <div key={i} className="h-40 shimmer" />)}
      </div>
    );
  }

  return (
    <motion.div initial="hidden" animate="show" variants={{ hidden:{}, show:{} }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {cards.map((card, idx) => <Card key={idx} card={card} index={idx} />)}
    </motion.div>
  );
};

export default SummaryCards;
