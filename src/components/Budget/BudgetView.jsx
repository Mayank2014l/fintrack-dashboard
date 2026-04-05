import React, { useState, useMemo } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../../utils/mockData';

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
        className="w-full max-w-sm rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-base font-semibold text-textMain">{editing ? 'Edit Budget' : 'Add Budget'}</h2>
          <button onClick={onClose} className="text-textMuted hover:text-textMain"><X size={18}/></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} disabled={!!editing}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary disabled:opacity-60">
              {CATEGORIES.expense.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Monthly Limit (₹)</label>
            <input type="number" value={limit} onChange={e => setLimit(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary"
              placeholder="e.g. 15000" />
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm text-textMuted hover:bg-background">Cancel</button>
          <button onClick={handleSave} className="rounded-xl gradient-primary px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
            {editing ? 'Save Changes' : 'Add Budget'}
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

  const container = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.07}} };
  const item      = { hidden:{opacity:0, y:14}, show:{opacity:1, y:0} };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textMain">Budget Planner</h1>
          <p className="text-sm text-textMuted mt-1">Tracking {MONTH_NAMES[refMonth.month]} {refMonth.year}</p>
        </div>
        {role === 'Admin' && (
          <button onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 card-hover">
            <Plus size={16}/> Add Budget
          </button>
        )}
      </motion.div>

      {/* Summary Banner */}
      <motion.div variants={item} className="rounded-2xl gradient-primary glow-primary p-6 text-white shadow-sm relative overflow-hidden">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl pointer-events-none"/>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-blue-200">Total Monthly Budget</p>
            <p className="text-3xl font-extrabold">{fmt(totalBudget)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-200">Total Spent</p>
            <p className="text-2xl font-bold">{fmt(totalSpent)}</p>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-blue-200 mb-2">
            <span>{totalPct.toFixed(0)}% used</span>
            <span>{fmt(Math.max(totalBudget - totalSpent, 0))} remaining</span>
          </div>
          <div className="relative h-2.5 w-full rounded-full bg-white/20 overflow-visible">
            <motion.div initial={{width:0}} animate={{width:`${totalPct}%`}} transition={{duration:0.8, ease:'easeOut'}}
              className={`h-full rounded-full ${totalPct >= 100 ? 'bg-red-400' : totalPct >= 80 ? 'bg-yellow-300' : 'bg-white'}`}/>
            {todayMarkerPct !== null && (
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
                style={{ left: `${todayMarkerPct}%` }}>
                <div className="h-4 w-0.5 bg-white/70 rounded-full"/>
                <span className="text-[9px] text-white/70 font-medium mt-0.5 whitespace-nowrap">Today</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Budget Cards */}
      {budgets.length === 0 ? (
        <motion.div variants={item} className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-semibold text-textMain">No budgets set</p>
          <p className="text-sm text-textMuted mt-1">Click "Add Budget" to start tracking</p>
        </motion.div>
      ) : (
        <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map(budget => {
            const spent   = spendingByCategory[budget.category] || 0;
            const pct     = budget.limit > 0 ? Math.min((spent / budget.limit) * 100, 100) : 0;
            const over    = spent > budget.limit;
            const warning = pct >= 80 && !over;
            const barColor = over ? '#fb7185' : warning ? '#fbbf24' : '#34d399';
            const statusIcon = over
              ? <AlertTriangle size={15} className="text-danger"/>
              : warning ? <AlertTriangle size={15} className="text-warning"/>
              : <CheckCircle2 size={15} className="text-success"/>;

            // Expected spend by today
            const expectedPct = todayMarkerPct ?? 100;

            return (
              <motion.div variants={item} key={budget.id}
                className={`card-hover gradient-border group rounded-2xl border bg-surface p-5 shadow-sm ${over ? 'border-danger/40' : warning ? 'border-warning/30' : 'border-border'}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {statusIcon}
                    <h3 className="font-semibold text-textMain">{budget.category}</h3>
                  </div>
                  {role === 'Admin' && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(budget)} className="p-1.5 rounded-lg text-textMuted hover:text-primary hover:bg-primary/10"><Edit2 size={13}/></button>
                      <button onClick={() => handleDelete(budget.id)} className="p-1.5 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10"><Trash2 size={13}/></button>
                    </div>
                  )}
                </div>

                <div className="mt-2 mb-3">
                  <div className="flex justify-between text-xs text-textMuted mb-2">
                    <span>Spent: <strong className={over ? 'text-danger' : 'text-textMain'}>{fmt(spent)}</strong></span>
                    <span>Limit: <strong className="text-textMain">{fmt(budget.limit)}</strong></span>
                  </div>
                  {/* Progress bar with today marker */}
                  <div className="relative h-2 w-full rounded-full bg-border overflow-visible">
                    <motion.div initial={{width:0}} animate={{width:`${pct}%`}} transition={{duration:0.7, ease:'easeOut'}}
                      className="h-full rounded-full" style={{backgroundColor: barColor}}/>
                    {/* Today marker */}
                    {todayMarkerPct !== null && expectedPct < 100 && (
                      <div title={`Expected ${expectedPct}% by today`}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-0.5 rounded-full bg-primary/70 z-10"
                        style={{left:`${expectedPct}%`}}/>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-textMuted">{pct.toFixed(0)}% used</span>
                    {todayMarkerPct !== null && (
                      <span className="text-[10px] text-primary font-medium">
                        {pct > expectedPct ? `+${(pct - expectedPct).toFixed(0)}% over pace` : `On track`}
                      </span>
                    )}
                  </div>
                </div>

                <div className={`text-xs font-semibold ${over ? 'text-danger' : 'text-textMuted'}`}>
                  {over
                    ? `⚠️ Over by ${fmt(spent - budget.limit)}`
                    : `${fmt(budget.limit - spent)} remaining`}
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
