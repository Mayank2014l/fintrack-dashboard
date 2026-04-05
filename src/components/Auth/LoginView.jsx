import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginView = () => {
  const { login } = useFinance();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    // Demo logic: Admin vs Viewer based on email
    if (email.includes('admin')) {
      login('Admin');
      toast.success('Logged in as Admin');
    } else if (email.includes('viewer')) {
      login('Viewer');
      toast.success('Logged in as Viewer');
    } else {
      toast.error('Use admin@ demo.com or viewer@ demo.com');
    }
  };

  const setDemoCredentials = (role) => {
    setEmail(`${role.toLowerCase()}@demo.com`);
    setPassword('demo123');
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-4 animate-in fade-in">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
      >
        <div className="p-8">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-textMain tracking-tight">Welcome Back</h1>
            <p className="mt-2 text-sm text-textMuted">Sign in to your FinTrack dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="admin@demo.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primaryHover"
            >
              Sign In <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Demo Accounts Wrapper underneath */}
        <div className="border-t border-border bg-background/50 p-6">
          <p className="mb-3 text-center text-xs font-semibold text-textMuted uppercase">Demo Credentials</p>
          <div className="flex gap-3">
            <button 
              onClick={() => setDemoCredentials('Admin')}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border bg-surface py-2 text-xs font-medium text-textMain hover:border-primary transition-colors"
            >
              <ShieldCheck size={14} className="text-primary" /> Admin
            </button>
            <button 
              onClick={() => setDemoCredentials('Viewer')}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border bg-surface py-2 text-xs font-medium text-textMain hover:border-primary transition-colors"
            >
              <Eye size={14} className="text-success" /> Viewer
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginView;
