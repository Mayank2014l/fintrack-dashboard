import React, { useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion } from 'framer-motion';
import { FileText, Download, Share2, Filter, TrendingUp, ArrowDownRight, ArrowUpRight, Calendar, PieChart, Activity, Sparkles, Printer } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
import AnimatedCounter from '../UI/AnimatedCounter';

const ReportsView = () => {
  const { transactions, isLoading } = useFinance();

  const reportData = useMemo(() => {
    // Generate data for the last 6 months
    const end = new Date();
    const start = subMonths(end, 5);
    const months = eachMonthOfInterval({ start, end });

    return months.map(month => {
      const startM = startOfMonth(month);
      const endM = endOfMonth(month);
      
      const monthTrans = transactions.filter(t => {
        const d = new Date(t.date);
        return d >= startM && d <= endM;
      });

      const income = monthTrans.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
      const expense = monthTrans.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
      const savings = income - expense;
      const savingsRate = income > 0 ? (savings / income) * 100 : 0;

      return {
        monthName: format(month, 'MMMM yyyy'),
        shortMonth: format(month, 'MMM'),
        year: format(month, 'yyyy'),
        income,
        expense,
        savings,
        savingsRate,
        transactionCount: monthTrans.length
      };
    }).reverse();
  }, [transactions]);

  const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } } };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-10 pb-20">
      
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 no-print">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <FileText size={28} className="text-primary" />
            <h1 className="text-2xl font-black tracking-tighter text-textMain uppercase">Financial Intelligence</h1>
          </div>
          <p className="text-sm text-textMuted font-medium italic">Comprehensive audit of historical capital flux and performance vectors.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrint} className="flex items-center gap-2.5 rounded-[20px] glass-card px-6 py-3 text-sm font-black text-textMain hover:bg-background transition-all shadow-xl shadow-black/5 active:scale-95">
            <Printer size={18} /> PRINT AUDIT
          </button>
          <button className="flex items-center gap-2.5 rounded-[20px] bg-primary text-white px-8 py-3.5 text-sm font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all tracking-widest">
            <Download size={18} /> EXPORT PDF
          </button>
        </div>
      </motion.div>

      {/* Primary Analytics Card */}
      <motion.div variants={item} className="glass-card rounded-[48px] p-12 relative overflow-hidden bg-gradient-to-br from-primary/5 via-transparent to-transparent border-white/20 dark:border-white/5 no-print">
        <div className="absolute top-0 right-0 p-20 bg-primary/5 rounded-bl-[160px] -mr-10 -mt-10" />
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="w-full md:w-1/3 flex flex-col items-center justify-center p-8 rounded-[40px] bg-white/40 dark:bg-black/20 border border-white/40 shadow-inner">
             <div className="h-20 w-20 rounded-[28px] bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/30 mb-6">
                <Activity size={36} />
             </div>
             <p className="text-[10px] font-black text-textMuted uppercase tracking-[0.3em] mb-2">Global Health Score</p>
             <div className="text-5xl font-black text-textMain tracking-tighter flex items-center gap-1">
                94<span className="text-xl text-primary opacity-60">/100</span>
             </div>
             <div className="mt-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-success/10 text-success text-[10px] font-black tracking-widest uppercase">
                <Sparkles size={12} /> Optimized
             </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-x-12 gap-y-10">
             <div className="space-y-2">
                <p className="text-[10px] font-black text-textMuted uppercase tracking-widest">Net Revenue</p>
                <div className="text-3xl font-black text-textMain tracking-tighter"><AnimatedCounter value={reportData[0]?.income || 0} /></div>
                <div className="flex items-center gap-1 text-success text-[10px] font-bold">
                   <ArrowUpRight size={14} /> 12.4% vs LTM
                </div>
             </div>
             <div className="space-y-2">
                <p className="text-[10px] font-black text-textMuted uppercase tracking-widest">Outflow Flux</p>
                <div className="text-3xl font-black text-danger tracking-tighter"><AnimatedCounter value={reportData[0]?.expense || 0} /></div>
                <div className="flex items-center gap-1 text-danger text-[10px] font-bold">
                   <ArrowDownRight size={14} /> 3.2% vs LTM
                </div>
             </div>
             <div className="space-y-2">
                <p className="text-[10px] font-black text-textMuted uppercase tracking-widest">Savings Quotient</p>
                <div className="text-3xl font-black text-success tracking-tighter">{reportData[0]?.savingsRate.toFixed(1)}%</div>
                <div className="h-1.5 w-full rounded-full bg-border/30 mt-3 overflow-hidden">
                   <motion.div initial={{width:0}} animate={{width:`${reportData[0]?.savingsRate || 0}%`}} className="h-full rounded-full bg-success shadow-lg shadow-success/20" />
                </div>
             </div>
             <div className="space-y-2">
                <p className="text-[10px] font-black text-textMuted uppercase tracking-widest">Temporal Density</p>
                <div className="text-3xl font-black text-textMain tracking-tighter">{reportData[0]?.transactionCount || 0}</div>
                <p className="text-[10px] font-bold text-textMuted opacity-60">Ops this period</p>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Historical Audit Logs */}
      <motion.div variants={item} className="space-y-6">
        <div className="flex items-center justify-between px-4 no-print">
            <h2 className="text-xs font-black text-textMain uppercase tracking-[0.3em]">Temporal Audit Logs</h2>
            <div className="flex items-center gap-4 text-[10px] font-black text-textMuted opacity-40 uppercase tracking-widest">
                <span>Fiscal Year 2026/27</span>
                <div className="h-4 w-px bg-border/50" />
                <span>H1 Audit</span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
            {reportData.map((data, idx) => (
                <motion.div 
                    key={data.monthName}
                    variants={item}
                    className="glass-card rounded-[32px] p-8 flex flex-col md:flex-row items-center justify-between gap-8 border-white/20 dark:border-white/5 group hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden"
                >
                    <div className="absolute inset-y-0 left-0 w-1.5 bg-primary/20 group-hover:bg-primary transition-colors" />
                    
                    <div className="flex items-center gap-6 flex-1 min-w-0">
                        <div className="h-16 w-16 rounded-2xl bg-background flex flex-col items-center justify-center border border-border shadow-inner group-hover:scale-105 transition-transform shrink-0">
                            <span className="text-[9px] font-black text-textMuted uppercase tracking-widest leading-none">{data.year}</span>
                            <span className="text-xl font-black text-textMain tracking-tighter leading-none mt-1">{data.shortMonth}</span>
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-lg font-black text-textMain uppercase tracking-tighter leading-tight">{data.monthName}</h3>
                            <div className="flex items-center gap-4 mt-1.5">
                                <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest flex items-center gap-1">
                                    <Calendar size={10} /> {data.transactionCount} Transactional Vectors
                                </span>
                                {idx === 0 && (
                                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest">Real-time</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-12 shrink-0">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-textMuted uppercase tracking-widest mb-1 opacity-60">Inflow</p>
                            <p className="text-base font-black text-success tracking-tighter">{fmt(data.income)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-textMuted uppercase tracking-widest mb-1 opacity-60">Outflow</p>
                            <p className="text-base font-black text-danger tracking-tighter">{fmt(data.expense)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-textMuted uppercase tracking-widest mb-1 opacity-60">Delta</p>
                            <p className={`text-base font-black tracking-tighter ${data.savings >= 0 ? 'text-textMain' : 'text-danger'}`}>{fmt(data.savings)}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pl-8 border-l border-border/50 no-print">
                        <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-background border border-border text-textMuted hover:text-primary hover:border-primary transition-all active:scale-90">
                           <Download size={16} />
                        </button>
                        <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-background border border-border text-textMuted hover:text-textMain hover:border-textMain transition-all active:scale-90">
                           <Share2 size={16} />
                        </button>
                    </div>
                </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Strategic Intelligence Footer */}
      <motion.div variants={item} className="flex items-center justify-center gap-4 text-[10px] font-black text-textMuted uppercase tracking-[0.4em] opacity-40 py-10 no-print">
         <Sparkles size={14} /> SECURE AUDIT SYNCED <Sparkles size={14} />
      </motion.div>

      {/* Print-only Footer */}
      <div className="hidden print:block fixed bottom-0 left-0 right-0 p-8 border-t border-black/10 text-xs text-center text-black/40 italic">
        Computer generated financial intelligence report. Processed by FinTrack Neural Core. Date: {new Date().toLocaleString()}
      </div>

    </motion.div>
  );
};

export default ReportsView;
