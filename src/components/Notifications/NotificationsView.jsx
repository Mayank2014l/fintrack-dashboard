import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Filter, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationsView = () => {
  const notifications = [
    { id: 1, type: 'warning', title: 'Budget Limit Exceeded', description: 'You spent ₹6,500 on Dining, exceeding your ₹6,000 limit.', time: '2 hours ago', icon: <AlertTriangle size={18} />, color: 'text-warning bg-warning/10' },
    { id: 2, type: 'success', title: 'Salary Credited', description: '₹85,000 has been credited to your Primary Bank account.', time: '1 day ago', icon: <CheckCircle size={18} />, color: 'text-success bg-success/10' },
    { id: 3, type: 'info', title: 'New Feature Available', description: 'You can now export your financial reports directly as PDF!', time: '3 days ago', icon: <Info size={18} />, color: 'text-primary bg-primary/10' },
    { id: 4, type: 'warning', title: 'Goal Deadline Approaching', description: 'Your "MacBook Pro M4" goal deadline is in 10 days.', time: '4 days ago', icon: <AlertTriangle size={18} />, color: 'text-danger bg-danger/10' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-2xl font-bold text-textMain">Notifications</h1>
          <p className="text-sm text-textMuted tracking-tight leading-none mt-1">Stay updated with your financial activity.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-xl glass-card hover:bg-background transition-colors text-textMuted hover:text-danger">
            <Trash2 size={18} />
          </button>
          <button className="flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-sm font-bold text-textMain hover:bg-background transition-colors">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {notifications.map((notif, idx) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="glass-card rounded-2xl p-5 flex gap-4 cursor-pointer relative overflow-hidden group"
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${notif.color}`}>
                {notif.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-textMain group-hover:text-primary transition-colors">{notif.title}</h3>
                  <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest">{notif.time}</span>
                </div>
                <p className="text-sm text-textMuted leading-relaxed">{notif.description}</p>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="text-center py-6">
        <button className="text-xs font-bold text-primary hover:opacity-80 transition-opacity uppercase tracking-widest">Load Older Notifications</button>
      </div>
    </div>
  );
};

export default NotificationsView;
