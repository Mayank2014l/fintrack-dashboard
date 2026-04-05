import React, { useState, useRef, useEffect } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { Sparkles, TrendingDown, Target, Zap, ArrowRight, MessageSquare, Send, Bot, User, Brain, Activity, ShieldCheck, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAdvisorView = () => {
  const { transactions, budgets, goals } = useFinance();
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', content: "Systems initialized. I am your Neural Financial Advisor. Analyzing your fiscal data vectors... How can I optimize your capital today?", time: 'Now' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const generateResponse = (text) => {
    const low = text.toLowerCase();
    if (low.includes('spending') || low.includes('expense')) {
      const totalExp = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
      return `Analysis indicates total outflows of ${new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(totalExp)}. Dominant vector detected in "Dining". Recommend 12% reduction to maintain goal velocity.`;
    }
    if (low.includes('goal') || low.includes('save')) {
      const topGoal = goals[0]?.title || 'active targets';
      return `Target tracking for "${topGoal}" is currently at 64% achieving nominal velocity. To expedite completion, I suggest allocating 5% from your Rent budget surplus.`;
    }
    return "Query processed. Your financial health score remains at 94/100. I recommend maintaining current capital allocations for the next 7 cycles.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), role: 'user', content: input, time: 'Just now' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg = { id: Date.now() + 1, role: 'ai', content: generateResponse(input), time: 'Just now' };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-5xl mx-auto h-[calc(100vh-180px)] flex flex-col gap-6">
      
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between px-6 py-4 glass-card rounded-[32px] border-white/20 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary relative">
             <Brain size={24} />
             <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-success border-2 border-surface animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter text-textMain uppercase">Neural Advisor v2.4</h1>
            <div className="flex items-center gap-1.5 text-[10px] font-black text-success uppercase tracking-widest">
               <ShieldCheck size={12} /> SECURE QUANTUM LINK ACTIVE
            </div>
          </div>
        </div>
        <button className="p-3 rounded-xl text-textMuted hover:text-primary hover:bg-primary/5 transition-all active:rotate-180 duration-500">
           <RefreshCw size={20} />
        </button>
      </motion.div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        
        {/* Chat Interface */}
        <motion.div variants={item} className="flex-1 glass-card rounded-[40px] flex flex-col overflow-hidden border-white/20 dark:border-white/5">
           <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-premium">
              {messages.map(msg => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }} 
                  animate={{ opacity: 1, scale: 1, y: 0 }} 
                  key={msg.id} 
                  className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'ai' ? 'bg-primary text-white shadow-primary/20' : 'bg-surface border border-border text-textMuted'}`}>
                     {msg.role === 'ai' ? <Sparkles size={18} /> : <User size={18} />}
                  </div>
                  <div className={`max-w-[80%] rounded-[24px] p-5 text-sm font-bold leading-relaxed shadow-sm ${msg.role === 'ai' ? 'bg-white/40 dark:bg-white/5 text-textMain border border-white/20 rounded-tl-none' : 'bg-primary text-white rounded-tr-none'}`}>
                     {msg.content}
                     <p className={`text-[9px] mt-2 font-black uppercase tracking-widest opacity-40 ${msg.role === 'user' ? 'text-right' : ''}`}>{msg.time}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                     <Sparkles size={18} />
                  </div>
                  <div className="bg-white/40 dark:bg-white/5 px-6 py-4 rounded-[24px] rounded-tl-none border border-white/20 flex gap-1.5">
                     <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="h-1.5 w-1.5 rounded-full bg-primary" />
                     <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="h-1.5 w-1.5 rounded-full bg-primary" />
                     <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                </div>
              )}
           </div>

           <div className="p-6 bg-background/50 border-t border-border/50">
              <div className="relative flex items-center gap-4">
                 <input 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder="Enter query for neural analysis..." 
                    className="flex-1 bg-surface border border-white/20 rounded-[28px] pl-8 pr-16 py-5 text-sm font-bold text-textMain outline-none focus:border-primary shadow-inner transition-all placeholder:text-textMuted/40"
                 />
                 <button 
                    onClick={handleSend}
                    className="absolute right-2 h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 active:scale-90 transition-all"
                 >
                    <Send size={20} />
                 </button>
              </div>
           </div>
        </motion.div>

        {/* Intelligence Context Panel */}
        <motion.div variants={item} className="w-full lg:w-80 flex flex-col gap-6">
           <div className="glass-card rounded-[32px] p-6 border-white/20 dark:border-white/5 space-y-6">
              <h3 className="text-[10px] font-black text-textMuted uppercase tracking-[0.3em]">Neural suggestions</h3>
              <div className="space-y-3">
                 {['How is my dining budget?', 'Can I achieve my Goa goal?', 'Predict next month\'s flux'].map(q => (
                    <button 
                      key={q} 
                      onClick={() => setInput(q)}
                      className="w-full text-left p-4 rounded-2xl bg-primary/5 border border-primary/10 text-[11px] font-black text-primary uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      {q}
                    </button>
                 ))}
              </div>
           </div>

           <div className="glass-card rounded-[32px] p-6 border-white/20 dark:border-white/5 flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 bg-success/5 rounded-bl-[80px] -mr-4 -mt-4" />
              <div className="relative z-10 space-y-6">
                 <h3 className="text-[10px] font-black text-textMuted uppercase tracking-[0.3em]">Operational KPI</h3>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-[11px] font-black text-textMain uppercase tracking-widest">Health</span>
                       <span className="text-xl font-black text-success">94/100</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-border/40 overflow-hidden">
                       <motion.div initial={{width:0}} animate={{width:'94%'}} className="h-full rounded-full bg-success" />
                    </div>
                    <div className="pt-4 border-t border-border/50">
                       <p className="text-[10px] font-bold text-textMuted leading-relaxed italic">"Optimal capital management detected. Your current strategy is yielding high efficiency."</p>
                    </div>
                 </div>
              </div>
           </div>
        </motion.div>

      </div>

    </motion.div>
  );
};

export default AIAdvisorView;
