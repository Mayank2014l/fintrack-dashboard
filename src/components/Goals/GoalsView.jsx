import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, X, PlusCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { differenceInDays, parseISO } from 'date-fns';

const EMOJI_OPTIONS = ['💻','🏖️','🏠','🚗','🏍️','📱','🎓','💍','✈️','🛡️','📷','🎮','👟','🏋️','💰'];
const COLOR_OPTIONS = ['#1a73e8','#10b981','#f59e0b','#fb7185','#7c3aed','#ec4899','#06b6d4','#f97316'];

// ─── Circular Progress Ring ──────────────────────────────────────────────────
const CircularRing = ({ pct, color, size = 110 }) => {
  const radius = (size - 14) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(pct, 100) / 100) * circumference;

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      {/* Background track */}
      <circle cx={size/2} cy={size/2} r={radius}
        fill="none" stroke="var(--border)" strokeWidth={8} />
      {/* Progress arc */}
      <motion.circle
        cx={size/2} cy={size/2} r={radius}
        fill="none" stroke={color} strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
      />
    </svg>
  );
};

// ─── Goal Modal ───────────────────────────────────────────────────────────────
const GoalModal = ({ isOpen, onClose, editing }) => {
  const { addGoal, editGoal } = useFinance();
  const [form, setForm] = useState({
    title:         editing?.title         || '',
    emoji:         editing?.emoji         || '💰',
    targetAmount:  editing?.targetAmount  || '',
    currentAmount: editing?.currentAmount || '',
    deadline:      editing?.deadline      || '',
    color:         editing?.color         || '#1a73e8',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.title || !form.targetAmount) { toast.error('Title and target amount required'); return; }
    const data = { ...form, targetAmount: Number(form.targetAmount), currentAmount: Number(form.currentAmount) || 0 };
    if (editing) { editGoal(editing.id, data); toast.success('Goal updated ✅'); }
    else         { addGoal(data); toast.success('Goal created 🎯'); }
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}}
        className="w-full max-w-md rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-base font-semibold text-textMain">{editing ? 'Edit Goal' : 'New Goal'}</h2>
          <button onClick={onClose} className="text-textMuted hover:text-textMain"><X size={18}/></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Pick an Emoji</label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map(e => (
                <button key={e} onClick={() => set('emoji', e)}
                  className={`text-xl p-1.5 rounded-lg transition-all ${form.emoji === e ? 'bg-primary/15 ring-2 ring-primary scale-110' : 'hover:bg-background'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Goal Title</label>
            <input value={form.title} onChange={e => set('title', e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary"
              placeholder="e.g. MacBook Pro M4" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-textMuted uppercase">Target (₹)</label>
              <input type="number" value={form.targetAmount} onChange={e => set('targetAmount', e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary" placeholder="200000"/>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-textMuted uppercase">Saved So Far (₹)</label>
              <input type="number" value={form.currentAmount} onChange={e => set('currentAmount', e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary" placeholder="0"/>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Deadline</label>
            <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary"/>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Color</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button key={c} onClick={() => set('color', c)}
                  style={{backgroundColor: c}}
                  className={`h-7 w-7 rounded-full transition-all ${form.color === c ? 'ring-2 ring-offset-2 ring-primary scale-110' : 'hover:scale-105'}`}/>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm text-textMuted hover:bg-background">Cancel</button>
          <button onClick={handleSave} className="rounded-xl gradient-primary px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
            {editing ? 'Save Changes' : 'Create Goal'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Add Funds Modal ───────────────────────────────────────────────────────────
const AddFundsModal = ({ isOpen, onClose, goal }) => {
  const { addFundsToGoal } = useFinance();
  const [amount, setAmount] = useState('');
  const fmt = v => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v);
  const remaining = goal ? goal.targetAmount - goal.currentAmount : 0;

  const handleAdd = () => {
    const n = Number(amount);
    if (!n || n <= 0) { toast.error('Enter a valid amount'); return; }
    if (n > remaining) { toast.error(`Max: ${fmt(remaining)}`); return; }
    addFundsToGoal(goal.id, n);
    toast.success(`${fmt(n)} added 🎉`);
    onClose();
  };

  if (!isOpen || !goal) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}}
        className="w-full max-w-sm rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{goal.emoji}</span>
            <h2 className="text-base font-semibold text-textMain">{goal.title}</h2>
          </div>
          <button onClick={onClose} className="text-textMuted hover:text-textMain"><X size={18}/></button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-textMuted">Remaining: <strong className="text-textMain">{fmt(remaining)}</strong></p>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase">Amount (₹)</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-textMain outline-none focus:border-primary"
              placeholder="e.g. 5000"/>
          </div>
          <div className="flex flex-wrap gap-2">
            {[1000,2000,5000,10000].map(q => (
              <button key={q} onClick={() => setAmount(String(q))}
                className="rounded-lg border border-border px-3 py-1 text-xs font-medium text-textMuted hover:border-primary hover:text-primary transition-colors">
                +{fmt(q)}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm text-textMuted hover:bg-background">Cancel</button>
          <button onClick={handleAdd} className="rounded-xl gradient-success px-5 py-2 text-sm font-semibold text-white hover:opacity-90">Add Funds</button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Main Goals View ───────────────────────────────────────────────────────────
const GoalsView = () => {
  const { goals, deleteGoal, role } = useFinance();
  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [isFundsOpen, setIsFundsOpen]   = useState(false);
  const [editingGoal, setEditingGoal]   = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);

  const fmt = v => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v);

  const handleDelete   = (id) => { deleteGoal(id); toast.success('Goal removed'); };
  const handleEdit     = (g)  => { setEditingGoal(g); setIsModalOpen(true); };
  const handleAddFunds = (g)  => { setSelectedGoal(g); setIsFundsOpen(true); };
  const handleClose    = ()   => { setIsModalOpen(false); setEditingGoal(null); };
  const handleFundsClose = () => { setIsFundsOpen(false); setSelectedGoal(null); };

  const totalSaved  = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);

  const container = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.08}} };
  const item      = { hidden:{opacity:0, y:16}, show:{opacity:1, y:0} };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">

      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textMain">Goals Tracker</h1>
          <p className="text-sm text-textMuted mt-1">{goals.length} active goals · {fmt(totalSaved)} saved of {fmt(totalTarget)}</p>
        </div>
        {role === 'Admin' && (
          <button onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 card-hover">
            <Plus size={16}/> New Goal
          </button>
        )}
      </motion.div>

      {/* Overall Progress */}
      {goals.length > 0 && (
        <motion.div variants={item} className="rounded-2xl gradient-primary glow-primary p-6 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl pointer-events-none"/>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-sm text-blue-200">Total Across All Goals</p>
              <p className="text-3xl font-extrabold">{fmt(totalSaved)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-200">Target</p>
              <p className="text-2xl font-bold">{fmt(totalTarget)}</p>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-blue-200 mb-1.5">
              <span>{totalTarget > 0 ? ((totalSaved/totalTarget)*100).toFixed(1) : 0}% achieved</span>
              <span>{fmt(totalTarget - totalSaved)} remaining</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/20 overflow-hidden">
              <motion.div initial={{width:0}} animate={{width:`${totalTarget>0?(totalSaved/totalTarget)*100:0}%`}}
                transition={{duration:0.9, ease:'easeOut'}} className="h-full rounded-full bg-white"/>
            </div>
          </div>
        </motion.div>
      )}

      {/* Goal Cards with Circular Rings */}
      {goals.length === 0 ? (
        <motion.div variants={item} className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-5xl mb-3">🎯</p>
          <p className="font-semibold text-textMain">No goals yet</p>
          <p className="text-sm text-textMuted mt-1">Click "New Goal" to get started</p>
        </motion.div>
      ) : (
        <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {goals.map(goal => {
            const pct     = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
            const reached = pct >= 100;
            const daysLeft = goal.deadline ? differenceInDays(parseISO(goal.deadline), new Date()) : null;
            const deadlineLabel = daysLeft === null ? 'No deadline'
              : daysLeft < 0 ? 'Deadline passed'
              : daysLeft === 0 ? 'Due today!'
              : `${daysLeft} days left`;

            return (
              <motion.div variants={item} key={goal.id}
                className="card-hover gradient-border group rounded-2xl border border-border bg-surface p-6 shadow-sm relative overflow-hidden">
                {/* Top colored bar */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{backgroundColor: goal.color}}/>

                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0 pr-3">
                    <h3 className="font-bold text-lg text-textMain leading-tight">{goal.emoji} {goal.title}</h3>
                    <p className={`text-xs mt-1 ${daysLeft !== null && daysLeft < 30 && !reached ? 'text-warning font-medium' : 'text-textMuted'}`}>
                      📅 {deadlineLabel}
                    </p>
                  </div>
                  {role === 'Admin' && (
                    <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(goal)} className="p-1.5 rounded-lg text-textMuted hover:text-primary hover:bg-primary/10"><Edit2 size={13}/></button>
                      <button onClick={() => handleDelete(goal.id)} className="p-1.5 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10"><Trash2 size={13}/></button>
                    </div>
                  )}
                </div>

                {/* Circular Ring + Amount */}
                <div className="flex items-center justify-center gap-6 my-4">
                  <div className="relative">
                    <CircularRing pct={pct} color={goal.color} size={110} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-extrabold text-textMain" style={{color: goal.color}}>
                        {pct.toFixed(0)}%
                      </span>
                      <span className="text-[10px] text-textMuted font-medium">complete</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-textMuted">Saved</p>
                      <p className="text-base font-bold text-textMain">{fmt(goal.currentAmount)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-textMuted">Target</p>
                      <p className="text-base font-semibold text-textMuted">{fmt(goal.targetAmount)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-textMuted">Remaining</p>
                      <p className="text-base font-semibold" style={{color: goal.color}}>{fmt(Math.max(goal.targetAmount - goal.currentAmount, 0))}</p>
                    </div>
                  </div>
                </div>

                {/* Action */}
                {reached ? (
                  <div className="rounded-xl bg-success/10 text-success text-sm font-semibold py-2.5 text-center">
                    🎉 Goal Achieved!
                  </div>
                ) : (
                  <button onClick={() => handleAddFunds(goal)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-sm font-medium text-textMuted hover:border-primary hover:text-primary transition-colors mt-2">
                    <PlusCircle size={15}/> Add Funds
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      )}

      <AnimatePresence>
        {isModalOpen && <GoalModal isOpen={isModalOpen} onClose={handleClose} editing={editingGoal}/>}
        {isFundsOpen && <AddFundsModal isOpen={isFundsOpen} onClose={handleFundsClose} goal={selectedGoal}/>}
      </AnimatePresence>
    </motion.div>
  );
};

export default GoalsView;
