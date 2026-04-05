import React from 'react';
import { User, Settings, Shield, Bell, Moon, Sun, CreditCard, LogOut, ChevronRight, Sparkles, ShieldCheck, Zap, Database, Download, Trash2, Key, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFinance } from '../../hooks/useFinance';
import AnimatedCounter from '../UI/AnimatedCounter';

const ProfileView = () => {
  const { theme, setTheme, role, setRole, setActiveTab } = useFinance();
  const settingsRef = React.useRef(null);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const toggleRole = () => setRole(role === 'Admin' ? 'Viewer' : 'Admin');

  const scrollToSettings = () => {
    settingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLogout = () => {
    if (window.confirm('Initiate quantum terminal decommissioning (Logout)?')) {
      window.location.reload();
    }
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-5xl mx-auto pb-20 space-y-10">
      
      {/* Identity Header */}
      <motion.div variants={item} className="flex flex-col md:flex-row items-center gap-10 p-10 rounded-[48px] glass-card bg-gradient-to-br from-primary/[0.08] via-transparent to-transparent border border-white/20 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-16 bg-primary/5 rounded-bl-[120px] -mr-8 -mt-8" />
        
        <div className="relative">
           <div className="h-32 w-32 rounded-[40px] bg-gradient-to-tr from-primary to-blue-400 border-4 border-white/40 shadow-2xl flex items-center justify-center text-4xl font-black text-white relative z-10 group cursor-pointer hover:rotate-6 transition-transform">
             JD
           </div>
           <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-2xl bg-success border-4 border-surface flex items-center justify-center text-white shadow-lg z-20 animate-bounce-subtle">
              <ShieldCheck size={20} />
           </div>
        </div>

        <div className="flex-1 text-center md:text-left relative z-10">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h1 className="text-3xl font-black tracking-tighter text-textMain uppercase">Jane Doe</h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">
               <Zap size={10} fill="currentColor" /> Pro SaaS Tier
            </span>
          </div>
          <p className="text-sm text-textMuted font-medium italic mb-6">Securing financial vectors since January 2024</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
             <div className="px-5 py-2.5 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-[10px] font-black text-textMain uppercase tracking-widest">Biometric Active</span>
             </div>
             <div className="px-5 py-2.5 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 flex items-center gap-2">
                <span className="text-[10px] font-black text-textMuted uppercase tracking-widest">Last Auth: 12m ago</span>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
           <button 
             onClick={scrollToSettings}
             className="p-4 rounded-[24px] glass-card border-white/30 text-textMuted hover:text-primary hover:scale-105 active:scale-95 transition-all shadow-xl"
             title="System Preferences"
           >
              <Settings size={22} />
           </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Security & Preferences */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Security Bento */}
          <motion.div variants={item} className="space-y-4">
             <h3 className="text-[10px] font-black text-textMuted uppercase tracking-[0.3em] px-4">Neural Security Layer</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                   { icon: <Fingerprint size={20} />, label: 'Biometric Access', status: 'Enabled', color: 'text-primary' },
                   { icon: <Key size={20} />, label: 'Quantum Encryption', status: '256-AES active', color: 'text-success' },
                   { icon: <Shield size={20} />, label: '2FA Verification', status: 'Standard active', color: 'text-warning' },
                   { icon: <Database size={20} />, label: 'Cloud Persistence', status: 'Immutable sync', color: 'text-primary' },
                ].map((item, idx) => (
                  <div key={idx} className="glass-card rounded-[32px] p-6 flex items-center justify-between group hover:border-primary/40 transition-all cursor-pointer">
                     <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl bg-background border border-border group-hover:text-primary transition-colors ${item.color}`}>
                           {item.icon}
                        </div>
                        <div>
                           <p className="text-sm font-bold text-textMain leading-none mb-1">{item.label}</p>
                           <p className="text-[10px] font-black text-textMuted uppercase tracking-widest opacity-60">{item.status}</p>
                        </div>
                     </div>
                     <ChevronRight size={16} className="text-textMuted opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
             </div>
          </motion.div>

          {/* Preferences Bento */}
          <motion.div ref={settingsRef} variants={item} className="space-y-4 scroll-mt-24">
             <h3 className="text-[10px] font-black text-textMuted uppercase tracking-[0.3em] px-4">System Preferences</h3>
             <div className="glass-card rounded-[40px] p-8 space-y-8 border-white/20 dark:border-white/5">
                
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-background border border-border flex items-center justify-center text-textMuted">
                         {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                      </div>
                      <div>
                        <p className="text-base font-black text-textMain uppercase tracking-tighter">Chromatic Mode</p>
                        <p className="text-[10px] font-bold text-textMuted uppercase tracking-widest opacity-60">Visual interface tone ({theme})</p>
                      </div>
                   </div>
                   <button 
                      onClick={toggleTheme}
                      className={`w-14 h-8 rounded-full transition-all relative ${theme === 'dark' ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-slate-300'}`}
                   >
                      <motion.div 
                        animate={{ x: theme === 'dark' ? 28 : 4 }}
                        className="h-6 w-6 bg-white rounded-full absolute top-1 shadow-md"
                      />
                   </button>
                </div>

                <div className="h-px bg-border/40" />

                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-background border border-border flex items-center justify-center text-primary">
                         <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-base font-black text-textMain uppercase tracking-tighter">Privilege Level</p>
                        <p className="text-[10px] font-bold text-textMuted uppercase tracking-widest opacity-60">Permission scope: {role.toUpperCase()}</p>
                      </div>
                   </div>
                   <button 
                      onClick={toggleRole}
                      className="px-5 py-2 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                   >
                      Switch to {role === 'Admin' ? 'Viewer' : 'Admin'}
                   </button>
                </div>

             </div>
          </motion.div>

        </div>

        {/* Right Column: SaaS Layer & Danger Zone */}
        <div className="space-y-8">
           
           {/* Subscription Card */}
           <motion.div variants={item} className="glass-card rounded-[40px] p-8 border-primary/20 bg-primary/[0.03] flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 bg-primary/10 rounded-bl-[80px] -mr-4 -mt-4" />
              <div className="h-16 w-16 rounded-[24px] bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/30 mb-6 relative z-10">
                 <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-black text-textMain uppercase tracking-tight relative z-10">SaaS PLATINUM</h3>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6 relative z-10">Pro Subscription Active</p>
              
              <div className="w-full space-y-4 mb-8 relative z-10">
                 <div className="flex items-center justify-between text-xs font-bold text-textMuted italic">
                    <span>Renewal in 14 days</span>
                    <span className="text-textMain">₹999 / mo</span>
                 </div>
                 <div className="h-1.5 w-full rounded-full bg-border/40 overflow-hidden">
                    <motion.div initial={{width:0}} animate={{width:'60%'}} className="h-full rounded-full bg-primary" />
                 </div>
              </div>

              <button className="w-full py-4 rounded-[48px] bg-white dark:bg-white/10 text-[10px] font-black text-textMain border border-border hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-95 uppercase tracking-widest relative z-10">
                 MANAGE BILLING VECTORS
              </button>
           </motion.div>

           {/* Danger Zone */}
           <motion.div variants={item} className="glass-card rounded-[40px] p-8 border-danger/10 bg-danger/[0.02] space-y-6">
              <h3 className="text-[10px] font-black text-danger uppercase tracking-[0.3em]">Critical Termination</h3>
              
              <div className="space-y-3">
                 <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-border hover:border-danger hover:text-danger transition-all group">
                    <span className="text-xs font-bold">Flush Local Vectors</span>
                    <Download size={16} className="text-textMuted group-hover:text-danger" />
                 </button>
                 <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-border hover:border-danger hover:bg-danger/5 hover:text-danger transition-all group">
                    <span className="text-xs font-extrabold">Decommission Account</span>
                    <Trash2 size={16} className="text-textMuted group-hover:text-danger" />
                 </button>
              </div>

              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-3 py-5 rounded-[24px] bg-danger text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-danger/20 hover:scale-105 active:scale-95 transition-all"
              >
                 <LogOut size={18} /> INITIATE LOGOUT
              </button>
           </motion.div>

        </div>

      </div>

      {/* Strategic Footer */}
      <motion.div variants={item} className="flex flex-col items-center gap-4 py-10 opacity-30">
         <div className="flex items-center gap-4 text-[10px] font-black text-textMuted uppercase tracking-[0.4em]">
            <Sparkles size={14} /> FINTRACK NEURAL ENGINE v2.4.0 <Sparkles size={14} />
         </div>
         <p className="text-[9px] font-bold text-textMuted uppercase tracking-widest">© 2026 QUANTUM FINANCIAL SOLUTIONS</p>
      </motion.div>
    </motion.div>
  );
};

export default ProfileView;
