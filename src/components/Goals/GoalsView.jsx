import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, X, Target, TrendingUp, Wallet, Sparkles, ArrowRight, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { differenceInDays, parseISO } from 'date-fns';
import AnimatedCounter from '../UI/AnimatedCounter';

const EMOJI_OPTIONS = ['💻','🏖️','🏠','🚗','📱','🎓','💍','✈️','🛡️','📷','🎮','👟','🏋️','💰','🏝️'];
const COLOR_OPTIONS = ['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#06b6d4','#f97316'];

// ─── Circular Progress Ring ──────────────────────────────────────────────────
const CircularRing = ({ pct, color, size = 120 }) => {
  const strokeWidth = 10;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(pct, 100) / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle cx={size/2} cy={size/2} r={radius}
          fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="text-border/30" />
        <motion.circle
          cx={size/2} cy={size/2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-black tracking-tighter" style={{ color }}>{Math.round(pct)}%</span>
        <span className="text-[8px] font-black uppercase tracking-widest text-textMuted opacity-60">Status</span>
      </div>
    </div>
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
    color:         editing?.color         || '#3b82f6',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.title || !form.targetAmount) { toast.error('Title and target amount required'); return; }
    const data = { ...form, targetAmount: Number(form.targetAmount), currentAmount: Number(form.currentAmount) || 0 };
    if (editing) { editGoal(editing.id, data); toast.success('Goal optimized'); }
    else         { addGoal(data); toast.success('Goal initialized'); }
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.9}}
        className="w-full max-w-md rounded-[40px] bg-surface border border-white/20 shadow-2xl overflow-hidden glass-card">
        <div className="flex items-center justify-between border-b border-border/50 px-10 py-8">
          <h2 className="text-xl font-black text-textMain tracking-tight">{editing ? 'ADJUST TARGET' : 'INITIALIZE TARGET'}</h2>
          <button onClick={onClose} className="p-2.5 rounded-2xl text-textMuted hover:text-textMain hover:bg-background transition-colors"><X size={22}/></button>
        </div>
        <div className="p-10 space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Select Identifier</label>
            <div className="flex flex-wrap gap-2.5">
              {EMOJI_OPTIONS.map(e => (
                <button key={e} onClick={() => set('emoji', e)}
                  className={`text-2xl h-11 w-11 flex items-center justify-center rounded-xl transition-all ${form.emoji === e ? 'bg-primary/20 ring-2 ring-primary scale-110 shadow-lg' : 'bg-background hover:bg-border/50'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Designation</label>
            <input value={form.title} onChange={e => set('title', e.target.value)}
              className="w-full rounded-[20px] border border-border bg-background px-6 py-4 text-sm font-bold text-textMain outline-none focus:border-primary transition-all"
              placeholder="e.g. Quantum Cluster Upgrade" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Target (₹)</label>
              <input type="number" value={form.targetAmount} onChange={e => set('targetAmount', e.target.value)}
                className="w-full rounded-[20px] border border-border bg-background px-6 py-4 text-sm font-bold text-textMain outline-none focus:border-primary" placeholder="500000"/>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Base (₹)</label>
              <input type="number" value={form.currentAmount} onChange={e => set('currentAmount', e.target.value)}
                className="w-full rounded-[20px] border border-border bg-background px-6 py-4 text-sm font-bold text-textMain outline-none focus:border-primary" placeholder="0"/>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Timeline Deadline</label>
            <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)}
              className="w-full rounded-[20px] border border-border bg-background px-6 py-4 text-sm font-bold text-textMain outline-none focus:border-primary appearance-none cursor-pointer"/>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Aesthetic Vector</label>
            <div className="flex gap-3 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button key={c} onClick={() => set('color', c)}
                  style={{backgroundColor: c}}
                  className={`h-9 w-9 rounded-2xl transition-all ${form.color === c ? 'ring-4 ring-offset-4 ring-background scale-110 shadow-lg' : 'hover:scale-105 opacity-60 hover:opacity-100'}`}/>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-4 border-t border-border/50 px-10 py-8 bg-background/50">
          <button onClick={onClose} className="rounded-2xl px-8 py-3 text-sm font-black text-textMuted hover:bg-background transition-colors">ABORT</button>
          <button onClick={handleSave} className="rounded-2xl bg-primary text-white px-10 py-3 text-sm font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 tracking-widest">
            {editing ? 'CALIBRATE' : 'INITIALIZE'}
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
    if (!n || n <= 0) { toast.error('Enter a valid magnitude'); return; }
    if (n > remaining) { toast.error(`Max cap reached at ${fmt(remaining)}`); return; }
    addFundsToGoal(goal.id, n);
    toast.success(`${fmt(n)} Capital Infused`);
    onClose();
  };

  if (!isOpen || !goal) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.9}}
        className="w-full max-w-sm rounded-[40px] bg-surface border border-white/20 shadow-2xl overflow-hidden glass-card">
        <div className="flex items-center justify-between border-b border-border/50 px-10 py-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{goal.emoji}</span>
            <h2 className="text-xl font-black text-textMain tracking-tighter">{goal.title}</h2>
          </div>
          <button onClick={onClose} className="p-2.5 rounded-2xl text-textMuted hover:text-textMain hover:bg-background transition-colors"><X size={22}/></button>
        </div>
        <div className="p-10 space-y-8">
          <div className="p-5 rounded-3xl bg-primary/5 border border-primary/10">
             <p className="text-[10px] font-black text-textMuted uppercase tracking-widest mb-1.5 opacity-60">Residual Target</p>
             <p className="text-2xl font-black text-primary">{fmt(remaining)}</p>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-textMuted uppercase tracking-[0.2em]">Inflow Magnitude (₹)</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              className="w-full rounded-[20px] border border-border bg-background px-6 py-4 text-sm font-bold text-textMain outline-none focus:border-primary"
              placeholder="e.g. 50000"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[5000, 10000, 25000, 50000].map(q => (
              <button key={q} onClick={() => setAmount(String(q))}
                className="rounded-2xl border border-border/50 px-4 py-3 text-[10px] font-black text-textMuted hover:border-primary hover:text-primary hover:bg-primary/5 transition-all active:scale-95 uppercase tracking-widest">
                +{fmt(q)}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-4 border-t border-border/50 px-10 py-8 bg-background/50">
          <button onClick={onClose} className="rounded-2xl px-8 py-3 text-sm font-black text-textMuted hover:bg-background transition-colors">CANCEL</button>
          <button onClick={handleAdd} className="rounded-2xl bg-success text-white px-10 py-3 text-sm font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-success/20 tracking-tighter uppercase">Infuse Capital</button>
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

  const handleDelete   = (id) => { deleteGoal(id); toast.success('Target decommissioned'); };
  const handleEdit     = (g)  => { setEditingGoal(g); setIsModalOpen(true); };
  const handleAddFunds = (g)  => { setSelectedGoal(g); setIsFundsOpen(true); };
  const handleClose    = ()   => { setIsModalOpen(false); setEditingGoal(null); };
  const handleFundsClose = () => { setIsFundsOpen(false); setSelectedGoal(null); };

  const totalSaved  = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const totalPct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const container = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.1}} };
  const item      = { hidden:{opacity:0, y:20}, show:{opacity:1, y:0, transition:{type:'spring', stiffness:260, damping:25}} };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-10">

      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <Target size={26} className="text-primary" />
            <h1 className="text-2xl font-black tracking-tight text-textMain capitalize">Quantum Targets</h1>
          </div>
          <p className="text-sm text-textMuted font-medium italic">Tracking {goals.length} operational goals and objectives.</p>
        </div>
        <div className="flex items-center gap-4">
             <div className="hidden lg:flex flex-col items-end">
                <span className="text-[9px] font-black text-textMuted uppercase tracking-[0.2em] mb-1">Global Achievement</span>
                <span className="text-sm font-black text-primary">{totalPct.toFixed(1)}% SUCCESS RATE</span>
             </div>
             {role === 'Admin' && (
               <button onClick={() => setIsModalOpen(true)}
                 className="flex items-center gap-2.5 rounded-[22px] bg-primary text-white px-8 py-3.5 text-sm font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all tracking-tight capitalize">
                 <Plus size={20}/> NEW TARGET
               </button>
             )}
        </div>
      </motion.div>

      {/* Global Status Banner */}
      {goals.length > 0 && (
        <motion.div variants={item} className="glass-card rounded-[40px] p-10 relative overflow-hidden bg-gradient-to-br from-primary/10 via-transparent to-transparent border-white/20 dark:border-white/5">
          <div className="absolute top-0 right-0 p-16 bg-primary/5 rounded-bl-[140px] -mr-8 -mt-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 items-center">
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary">
                        <TrendingUp size={32} />
                    </div>
                    <div>
                        <p className="text-[11px] font-black text-textMuted uppercase tracking-[0.2em] mb-1">Cumulative Capital</p>
                        <div className="text-4xl font-extrabold text-textMain tracking-tighter">
                            <AnimatedCounter value={totalSaved} />
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-10">
                   <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-textMuted uppercase tracking-widest">Total Objective</span>
                      <span className="text-lg font-bold text-textMuted/60">{fmt(totalTarget)}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black text-textMuted uppercase tracking-widest">Residual Vector</span>
                      <span className="text-lg font-bold text-success">{fmt(totalTarget - totalSaved)}</span>
                   </div>
                </div>
            </div>
            
            <div className="space-y-4">
               <div className="flex justify-between items-end mb-1">
                  <div>
                    <span className="text-5xl font-black tracking-tighter text-textMain">{totalPct.toFixed(0)}</span>
                    <span className="text-2xl font-black text-primary opacity-60 ml-1">% COMPLETE</span>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-black text-textMuted uppercase tracking-widest mb-1.5 opacity-60">Global Velocity</p>
                     <div className="flex items-center gap-1.5 text-success font-black text-xs">
                        <Sparkles size={14} /> OPTIMIZED
                     </div>
                  </div>
               </div>
               <div className="h-4 w-full rounded-2xl bg-border/30 overflow-hidden relative shadow-inner p-1">
                  <motion.div initial={{width:0}} animate={{width:`${totalPct}%`}} transition={{duration:1.5, ease:[0.16, 1, 0.3, 1]}}
                    className="h-full rounded-xl bg-primary shadow-lg shadow-primary/20 relative">
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </motion.div>
               </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Goal Cards */}
      {goals.length === 0 ? (
        <motion.div variants={item} className="glass-card rounded-[40px] p-24 text-center border-white/20">
          <div className="text-7xl mb-8 opacity-40 animate-pulse">🎯</div>
          <p className="text-2xl font-black text-textMain uppercase tracking-widest">Target Array Empty</p>
          <p className="text-sm text-textMuted mt-3 font-medium max-w-sm mx-auto">Neural sensors detect no active objectives. Initialize a new target to optimize your capital vector.</p>
        </motion.div>
      ) : (
        <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {goals.map(goal => {
            const pct     = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
            const reached = pct >= 100;
            const daysLeft = goal.deadline ? differenceInDays(parseISO(goal.deadline), new Date()) : null;
            const deadlineLabel = daysLeft === null ? 'Indefinite'
              : daysLeft < 0 ? 'Cycle Expired'
              : daysLeft === 0 ? 'CRITICAL: DUE TODAY'
              : `${daysLeft} CYCLES REMAINING`;

            return (
              <motion.div variants={item} key={goal.id}
                className="glass-card rounded-[48px] p-10 relative overflow-hidden group border-white/20 dark:border-white/5 hover:border-primary/40 transition-all">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 h-40 w-40 opacity-10 group-hover:opacity-15 transition-opacity -mr-8 -mt-8 rounded-bl-[100px]" style={{backgroundColor: goal.color}}/>

                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex items-center gap-4 mb-3">
                         <span className="text-4xl h-16 w-16 flex items-center justify-center rounded-[24px] bg-background shadow-inner transition-transform group-hover:rotate-12">{goal.emoji}</span>
                         <div>
                            <h3 className="font-extrabold text-xl text-textMain leading-none tracking-tight group-hover:text-primary transition-colors">{goal.title}</h3>
                            <p className={`text-[10px] font-black uppercase mt-2.5 tracking-widest flex items-center gap-1.5 ${daysLeft !== null && daysLeft < 15 && !reached ? 'text-danger' : 'text-textMuted'}`}>
                              <Sparkles size={10} /> {deadlineLabel}
                            </p>
                         </div>
                    </div>
                  </div>
                  {role === 'Admin' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(goal)} className="p-3 rounded-2xl text-textMuted hover:text-primary hover:bg-primary/10 transition-all active:scale-90"><Edit2 size={16}/></button>
                      <button onClick={() => handleDelete(goal.id)} className="p-3 rounded-2xl text-textMuted hover:text-danger hover:bg-danger/10 transition-all active:scale-90"><Trash2 size={16}/></button>
                    </div>
                  )}
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-10 my-8 relative z-10">
                   <CircularRing pct={pct} color={goal.color} size={150} />
                   <div className="flex-1 w-full space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                         <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-black text-textMuted uppercase tracking-widest opacity-60">Provisioned</span>
                            <span className="text-lg font-black text-textMain">{fmt(goal.currentAmount)}</span>
                         </div>
                         <div className="flex flex-col gap-1 items-end">
                            <span className="text-[10px] font-black text-textMuted uppercase tracking-widest opacity-60">Objective</span>
                            <span className="text-lg font-bold text-textMuted/60">{fmt(goal.targetAmount)}</span>
                         </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-border/30 overflow-hidden shadow-inner">
                         <motion.div initial={{width:0}} animate={{width:`${pct}%`}} transition={{duration:1.2}}
                           className="h-full rounded-full" style={{backgroundColor: goal.color}} />
                      </div>
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black text-textMuted uppercase tracking-widest">Residual Magnitude</span>
                         <span className="text-base font-black tracking-tighter" style={{color: goal.color}}>{fmt(Math.max(goal.targetAmount - goal.currentAmount, 0))}</span>
                      </div>
                   </div>
                </div>

                {/* Strategic Action */}
                <div className="mt-8 relative z-10">
                  {reached ? (
                    <div className="rounded-3xl bg-success/10 text-success text-[10px] font-black uppercase tracking-[0.2em] py-5 text-center shadow-inner flex items-center justify-center gap-3">
                      <Sparkles size={16} /> OBJECTIVE SECURED
                    </div>
                  ) : (
                    <button onClick={() => handleAddFunds(goal)}
                      className="group/btn flex w-full items-center justify-center gap-3 rounded-[24px] bg-background border border-border/50 py-5 text-[10px] font-black text-textMain uppercase tracking-[0.2em] hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-95 shadow-lg shadow-black/5">
                      INFUSE CAPITAL <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Strategy Footnote */}
      <motion.div variants={item} className="flex items-center justify-center gap-3 text-[10px] font-black text-textMuted uppercase tracking-widest opacity-40">
         <Sparkles size={12} /> ALL TARGETS REAL-TIME NEURAL SYNCED <Sparkles size={12} />
      </motion.div>

      <AnimatePresence>
        {isModalOpen && <GoalModal isOpen={isModalOpen} onClose={handleClose} editing={editingGoal}/>}
        {isFundsOpen && <AddFundsModal isOpen={isFundsOpen} onClose={handleFundsClose} goal={selectedGoal}/>}
      </AnimatePresence>
    </motion.div>
  );
};

export default GoalsView;
