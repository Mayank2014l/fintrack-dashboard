import React, { useState, useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, AlertTriangle, CheckCircle2, X, Sparkles, TrendingUp, Wallet, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../../utils/mockData';
import AnimatedCounter from '../UI/AnimatedCounter';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const BudgetModal = ({ isOpen, onClose, editing }) => {
  const { addBudget, editBudget, budgets } = useFinance();
  const [category, setCategory] = useState(editing?.category || CATEGORIES.expense[0]);
  const [limit, setLimit]       = useState(editing?.limit    || '');

  const handleSave = () => {
    if (!limit || isNaN(limit) || Number(limit) <= 0) { toast.error('Enter a valid limit'); return; }
    if (!editing && budgets.find(b => b.category === category)) { toast.error(`Budget for ${category} already exists`); return; }
    if (editing) { editBudget(editing.id, { category, limit: Number(limit) }); toast.success('Budget updated'); }
    else         { addBudget({ category, limit: Number(limit) }); toast.success('Budget added'); }
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.95 }}
        className="w-full max-w-sm rounded-[32px] bg-surface border border-white/20 shadow-2xl overflow-hidden glass-card">
        <div className="flex items-center justify-between border-b border-border/50 px-8 py-6">
          <h2 className="text-lg font-bold text-textMain">{editing ? 'Edit Budget' : 'Add Budget'}</h2>
          <button onClick={onClose} className="p-2 rounded-xl text-textMuted hover:text-textMain hover:bg-background transition-colors"><X size={20}/></button>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-textMuted uppercase tracking-widest">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} disabled={!!editing}
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-textMain outline-none focus:border-primary disabled:opacity-60 appearance-none">
              {CATEGORIES.expense.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-textMuted uppercase tracking-widest">Monthly Limit (₹)</label>
            <input type="number" value={limit} onChange={e => setLimit(e.target.value)}
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-textMain outline-none focus:border-primary"
              placeholder="e.g. 15000" />
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-border/50 px-8 py-6 bg-background/50">
          <button onClick={onClose} className="rounded-2xl px-6 py-2.5 text-sm font-bold text-textMuted hover:bg-background transition-colors">Cancel</button>
          <button onClick={handleSave} className="rounded-2xl bg-primary text-white px-8 py-2.5 text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
            {editing ? 'Save' : 'Add'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const BudgetView = () => {
  const { budgets, deleteBudget, transactions, role, selectedMonth } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const fmt = v => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v);

  const now = new Date();
  const refMonth = selectedMonth || { month: now.getMonth(), year: now.getFullYear() };

  // Calculate % of month elapsed (for "today" marker)
  const todayMarkerPct = useMemo(() => {
    if (selectedMonth) return null; // Only show for current month
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return Math.round((now.getDate() / daysInMonth) * 100);
  }, [selectedMonth]);

  const spendingByCategory = useMemo(() => {
    const map = {};
    transactions.forEach(t => {
      if (t.type !== 'expense') return;
      const d = new Date(t.date);
      if (d.getMonth() === refMonth.month && d.getFullYear() === refMonth.year)
        map[t.category] = (map[t.category] || 0) + Number(t.amount);
    });
    return map;
  }, [transactions, refMonth]);

  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent  = budgets.reduce((s, b) => s + (spendingByCategory[b.category] || 0), 0);
  const totalPct    = totalBudget > 0 ? Math.min((totalSpent / totalBudget) * 100, 100) : 0;

  const handleDelete = (id) => { deleteBudget(id); toast.success('Budget removed'); };
  const handleEdit   = (b)  => { setEditingBudget(b); setIsModalOpen(true); };
  const handleClose  = ()   => { setIsModalOpen(false); setEditingBudget(null); };

  const container = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.1}} };
  const item      = { hidden:{opacity:0, y:20}, show:{opacity:1, y:0, transition:{type:'spring', stiffness:260, damping:25}} };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <Wallet size={26} className="text-primary" />
            <h1 className="text-2xl font-extrabold tracking-tight text-textMain capitalize">Budget Planner</h1>
          </div>
          <p className="text-sm text-textMuted font-medium italic">Strategic allotment for {MONTH_NAMES[refMonth.month]} {refMonth.year}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary/5 border border-primary/10">
            <Sparkles size={16} className="text-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">AI Strategic Audit Active</span>
          </div>
          {role === 'Admin' && (
            <button onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-[20px] bg-primary text-white px-7 py-3 text-sm font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              <Plus size={20}/> INITIALIZE BUDGET
            </button>
          )}
        </div>
      </motion.div>

      {/* Summary Banner */}
      <motion.div variants={item} className="glass-card rounded-[40px] p-10 relative overflow-hidden bg-gradient-to-br from-primary/10 via-transparent to-transparent border-white/20 dark:border-white/5">
        <div className="absolute top-0 right-0 p-16 bg-primary/5 rounded-bl-[140px] -mr-8 -mt-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Liquid Provisions</p>
            <div className="text-4xl font-black text-textMain flex items-baseline gap-1.5">
               <AnimatedCounter value={totalBudget} />
               <span className="text-sm opacity-20 font-medium font-mono">.00</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Utilized Capital</p>
            <div className="text-4xl font-black text-primary flex items-baseline gap-1.5">
               <AnimatedCounter value={totalSpent} />
               <span className="text-sm opacity-20 font-medium font-mono">.00</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Residual Delta</p>
            <div className="text-4xl font-black text-success flex items-baseline gap-1.5">
               <AnimatedCounter value={Math.max(totalBudget - totalSpent, 0)} />
               <span className="text-sm opacity-20 font-medium font-mono">.00</span>
            </div>
          </div>
        </div>

        <div className="mt-12 relative pt-6">
          <div className="flex justify-between text-[11px] font-bold text-textMuted uppercase tracking-[0.2em] mb-3.5">
            <span className={totalPct >= 90 ? 'text-danger' : 'text-primary'}>{totalPct.toFixed(1)}% CONSUME VELOCITY</span>
            <span className="flex items-center gap-2">
              <TrendingUp size={14} className="text-success" /> OPTIMAL VARIANCE
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-border/40 overflow-visible relative">
            <motion.div initial={{width:0}} animate={{width:`${totalPct}%`}} transition={{duration:1.2, ease:[0.16, 1, 0.3, 1]}}
              className={`h-full rounded-full relative transition-colors ${totalPct >= 100 ? 'bg-danger shadow-2xl shadow-danger/30' : totalPct >= 80 ? 'bg-warning shadow-2xl shadow-warning/30' : 'bg-primary shadow-2xl shadow-primary/30'}`}>
               <div className="absolute top-0 right-0 h-full w-8 bg-white/30 blur-md rounded-full" />
            </motion.div>
            
            {todayMarkerPct !== null && (
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex flex-col items-center group"
                style={{ left: `${todayMarkerPct}%` }}>
                <div className="h-8 w-1 bg-white/60 rounded-full group-hover:bg-primary transition-all shadow-sm ring-4 ring-background/50 group-hover:scale-y-125"/>
                <div className="hidden group-hover:block absolute top-10 bg-black/90 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-xl font-black uppercase tracking-widest whitespace-nowrap shadow-2xl border border-white/20 z-50">
                  TEMPORAL PACE: {todayMarkerPct}%
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Budget Cards */}
      {budgets.length === 0 ? (
        <motion.div variants={item} className="glass-card rounded-[32px] p-20 text-center border-white/20">
          <div className="text-6xl mb-6 grayscale group-hover:grayscale-0 transition-all opacity-40">📊</div>
          <p className="text-xl font-black text-textMain uppercase tracking-widest">No Active Vectors</p>
          <p className="text-sm text-textMuted mt-2 font-medium">Initialize a budget constraint to begin strategic tracking.</p>
        </motion.div>
      ) : (
        <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets.map((budget, idx) => {
            const spent   = spendingByCategory[budget.category] || 0;
            const pct     = budget.limit > 0 ? Math.min((spent / budget.limit) * 100, 100) : 0;
            const over    = spent > budget.limit;
            const warning = pct >= 80 && !over;
            
            const expectedPct = todayMarkerPct ?? 100;
            const isAhead = pct > expectedPct + 5;
            const isBehind = pct < expectedPct - 10;

            return (
              <motion.div variants={item} key={budget.id}
                className={`glass-card rounded-[32px] p-7 relative overflow-hidden group border-white/20 dark:border-white/5 hover:border-primary/40 transition-all ${over ? 'ring-2 ring-danger/30' : ''}`}>
                
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm ${over ? 'bg-danger/10 text-danger' : warning ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                       {over ? <AlertTriangle size={24}/> : warning ? <AlertTriangle size={24}/> : <CheckCircle2 size={24}/>}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-textMain group-hover:text-primary transition-colors leading-none">{budget.category}</h3>
                      <p className={`text-[10px] font-black uppercase mt-2 tracking-widest ${over ? 'text-danger' : warning ? 'text-warning' : 'text-success'}`}>
                         {over ? 'LIMIT BREACHED' : warning ? 'HIGH FLUX' : 'NOMINAL RANGE'}
                      </p>
                    </div>
                  </div>
                  {role === 'Admin' && (
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button onClick={() => handleEdit(budget)} className="p-2.5 rounded-xl text-textMuted hover:text-primary hover:bg-primary/10 transition-all active:scale-90"><Edit2 size={16}/></button>
                      <button onClick={() => handleDelete(budget.id)} className="p-2.5 rounded-xl text-textMuted hover:text-danger hover:bg-danger/10 transition-all active:scale-90"><Trash2 size={16}/></button>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="flex items-baseline justify-between">
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Utilized</span>
                       <span className={`text-2xl font-black tracking-tight ${over ? 'text-danger' : 'text-textMain'}`}>{fmt(spent)}</span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                       <span className="text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Allotment</span>
                       <span className="text-base font-bold text-textMuted/60">{fmt(budget.limit)}</span>
                    </div>
                  </div>

                  <div className="relative h-2.5 w-full rounded-full bg-border/40 overflow-visible shadow-inner">
                    <motion.div initial={{width:0}} animate={{width:`${pct}%`}} transition={{duration:1.2, ease:[0.16, 1, 0.3, 1]}}
                      className={`h-full rounded-full transition-colors relative ${over ? 'bg-danger shadow-lg shadow-danger/20' : warning ? 'bg-warning shadow-lg shadow-warning/20' : 'bg-primary shadow-lg shadow-primary/20'}`}>
                        <div className="absolute top-0 right-0 h-full w-2 bg-white/30 blur-[2px] rounded-full" />
                    </motion.div>
                    
                    {todayMarkerPct !== null && (
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-5 w-5 rounded-full border-4 border-background bg-textMuted/30 z-10 transition-all hover:scale-125 cursor-help group/marker"
                        style={{left:`${expectedPct}%`}}>
                         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden group-hover/marker:block bg-black text-white text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest whitespace-nowrap shadow-2xl z-50">TEMPORAL TARGET</div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-textMuted">{pct.toFixed(1)}% CONSUME RATE</span>
                    {todayMarkerPct !== null && (
                      <span className={`flex items-center gap-1.5 ${isAhead ? 'text-danger' : isBehind ? 'text-success' : 'text-primary'}`}>
                        {isAhead ? 'OVER PACE' : isBehind ? 'UNDER PACE' : 'TARGET MATCH'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
                   <div className="flex flex-col gap-0.5">
                      <span className="text-[9px] font-bold text-textMuted uppercase tracking-[0.2em]">STRATEGIC ADVISORY</span>
                      <span className="text-[11px] font-black text-textMain uppercase flex items-center gap-1.5">
                         {over ? 'IMMEDIATE HALT' : warning ? 'ADJUST FLUX' : 'NOMINAL OP'} 
                         <ArrowRight size={12} className="text-primary" />
                      </span>
                   </div>
                   <div className={`text-base font-black italic tracking-tighter ${over ? 'text-danger' : 'text-success'}`}>
                      {over ? `-${fmt(spent - budget.limit)}` : `+${fmt(budget.limit - spent)}`}
                   </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      <AnimatePresence>
        {isModalOpen && <BudgetModal isOpen={isModalOpen} onClose={handleClose} editing={editingBudget}/>}
      </AnimatePresence>
    </motion.div>
  );
};

export default BudgetView;
