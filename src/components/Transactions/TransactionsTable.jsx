import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight, SearchX, Coffee, ShoppingCart, Home, Zap, Play, Car, Utensils, DollarSign, Briefcase, TrendingUp, MoreHorizontal, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import EmptyState from '../UI/EmptyState';
import Skeleton from '../UI/Skeleton';

const CATEGORY_CONFIG = {
  Salary:        { bg: 'bg-emerald-100 dark:bg-emerald-900/30',  text: 'text-emerald-700 dark:text-emerald-400', icon: <DollarSign size={14} /> },
  Freelance:     { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-700 dark:text-violet-400', icon: <Briefcase size={14} /> },
  Investments:   { bg: 'bg-cyan-100 dark:bg-cyan-900/30',     text: 'text-cyan-700 dark:text-cyan-400', icon: <TrendingUp size={14} /> },
  Rent:          { bg: 'bg-rose-100 dark:bg-rose-900/30',     text: 'text-rose-700 dark:text-rose-400', icon: <Home size={14} /> },
  Groceries:     { bg: 'bg-amber-100 dark:bg-amber-900/30',   text: 'text-amber-700 dark:text-amber-400', icon: <ShoppingCart size={14} /> },
  Dining:        { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', icon: <Utensils size={14} /> },
  Entertainment: { bg: 'bg-pink-100 dark:bg-pink-900/30',    text: 'text-pink-700 dark:text-pink-400', icon: <Play size={14} /> },
  Transport:     { bg: 'bg-blue-100 dark:bg-blue-900/30',    text: 'text-blue-700 dark:text-blue-400', icon: <Car size={14} /> },
  Utilities:     { bg: 'bg-teal-100 dark:bg-teal-900/30',    text: 'text-teal-700 dark:text-teal-400', icon: <Zap size={14} /> },
  Other:         { bg: 'bg-slate-100 dark:bg-slate-800',      text: 'text-slate-700 dark:text-slate-400', icon: <MoreHorizontal size={14} /> },
};

const TransactionsTable = ({ onEdit }) => {
  const { filteredTransactions, deleteTransaction, role, isLoading } = useFinance();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
      toast.success('Transaction deleted');
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const listContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.04 } }
  };
  const listItem = {
    hidden: { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="glass-card rounded-2xl bg-white/40 dark:bg-white/5 border-white/20 dark:border-white/5 shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-textMain">
          <thead>
            <tr className="border-b border-border/50 bg-black/5 dark:bg-white/[0.02]">
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Date</th>
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Description</th>
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Category</th>
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em]">Type</th>
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em] text-right">Amount</th>
              <th className="px-5 py-5 text-[10px] font-bold text-textMuted uppercase tracking-[0.2em] text-right">Actions</th>
            </tr>
          </thead>

          {isLoading ? (
            <tbody className="divide-y divide-border/50">
              {Array.from({ length: 7 }).map((_, idx) => (
                <tr key={idx}>
                  <td className="px-5 py-5"><Skeleton className="h-4 w-16" /></td>
                  <td className="px-5 py-5"><Skeleton className="h-4 w-44" /></td>
                  <td className="px-5 py-5"><Skeleton className="h-7 w-28 rounded-xl" /></td>
                  <td className="px-5 py-5"><Skeleton className="h-7 w-20 rounded-xl" /></td>
                  <td className="px-5 py-5 text-right"><Skeleton className="h-4 w-20 ml-auto" /></td>
                  <td className="px-5 py-5"><Skeleton className="h-8 w-8 rounded-lg ml-auto" /></td>
                </tr>
              ))}
            </tbody>
          ) : (
            <motion.tbody variants={listContainer} initial="hidden" animate="show" className="divide-y divide-border/30">
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-0">
                    <EmptyState icon={SearchX} title="No transactions found" description="Try adjusting your search or clearing the filter." />
                  </td>
                </tr>
              ) : (
                currentItems.map((tx) => {
                  const cfg = CATEGORY_CONFIG[tx.category] || CATEGORY_CONFIG['Other'];
                  return (
                    <motion.tr variants={listItem} key={tx.id} className="group hover:bg-primary/[0.03] transition-colors cursor-pointer">
                      <td className="whitespace-nowrap px-5 py-5 text-textMuted text-[11px] font-medium uppercase tracking-wider">{formatDate(tx.date)}</td>
                      <td className="px-5 py-5">
                        <p className="font-bold text-textMain group-hover:text-primary transition-colors text-sm">{tx.description}</p>
                      </td>
                      <td className="px-5 py-5">
                        <span className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold shadow-sm ${cfg.bg} ${cfg.text}`}>
                          {cfg.icon} {tx.category}
                        </span>
                      </td>
                      <td className="px-5 py-5">
                        <span className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold shadow-sm ${
                          tx.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                        }`}>
                          {tx.type === 'income' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-5 text-right">
                        <span className={`font-bold text-base currency-premium ${tx.type === 'income' ? 'text-success' : 'text-textMain'}`}>
                          {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                        </span>
                      </td>
                      <td className="px-5 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={(e) => { e.stopPropagation(); onEdit(tx); }} className="p-2 rounded-xl text-textMuted hover:text-primary hover:bg-primary/10 transition-all active:scale-90 border border-transparent hover:border-primary/20">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); handleDelete(tx.id); }} className="p-2 rounded-xl text-textMuted hover:text-danger hover:bg-danger/10 transition-all active:scale-90 border border-transparent hover:border-danger/20">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </motion.tbody>
          )}
        </table>
      </div>

      {totalPages > 1 && !isLoading && (
        <div className="flex items-center justify-between border-t border-border bg-background px-5 py-3">
          <span className="text-xs text-textMuted">
            {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length}
          </span>
          <div className="flex items-center gap-2">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}
              className="p-1 rounded-lg bg-surface border border-border hover:bg-border disabled:opacity-40 transition-colors text-textMain">
              <ChevronLeft size={15} />
            </button>
            <span className="text-xs font-medium text-textMain">{currentPage}/{totalPages}</span>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}
              className="p-1 rounded-lg bg-surface border border-border hover:bg-border disabled:opacity-40 transition-colors text-textMain">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsTable;
