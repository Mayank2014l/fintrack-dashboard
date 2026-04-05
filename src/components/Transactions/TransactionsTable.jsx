import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import EmptyState from '../UI/EmptyState';
import Skeleton from '../UI/Skeleton';

const CATEGORY_COLORS = {
  Salary:        { bg: 'bg-indigo-100 dark:bg-indigo-900/30',  text: 'text-indigo-700 dark:text-indigo-400' },
  Freelance:     { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-700 dark:text-violet-400' },
  Investments:   { bg: 'bg-cyan-100 dark:bg-cyan-900/30',     text: 'text-cyan-700 dark:text-cyan-400' },
  Rent:          { bg: 'bg-rose-100 dark:bg-rose-900/30',     text: 'text-rose-700 dark:text-rose-400' },
  Groceries:     { bg: 'bg-amber-100 dark:bg-amber-900/30',   text: 'text-amber-700 dark:text-amber-400' },
  Dining:        { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400' },
  Entertainment: { bg: 'bg-pink-100 dark:bg-pink-900/30',    text: 'text-pink-700 dark:text-pink-400' },
  Transport:     { bg: 'bg-blue-100 dark:bg-blue-900/30',    text: 'text-blue-700 dark:text-blue-400' },
  Utilities:     { bg: 'bg-teal-100 dark:bg-teal-900/30',    text: 'text-teal-700 dark:text-teal-400' },
  Other:         { bg: 'bg-slate-100 dark:bg-slate-800',      text: 'text-slate-700 dark:text-slate-400' },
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
    <div className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-textMain">
          <thead>
            <tr className="border-b border-border bg-background">
              <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider">Date</th>
              <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider">Description</th>
              <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider">Category</th>
              <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider">Type</th>
              <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider text-right">Amount</th>
              {role === 'Admin' && <th className="px-5 py-4 text-xs font-semibold text-textMuted uppercase tracking-wider text-right">Actions</th>}
            </tr>
          </thead>

          {isLoading ? (
            <tbody className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx}>
                  <td className="px-5 py-4"><Skeleton className="h-4 w-20" /></td>
                  <td className="px-5 py-4"><Skeleton className="h-4 w-36" /></td>
                  <td className="px-5 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                  <td className="px-5 py-4"><Skeleton className="h-6 w-16 rounded-full" /></td>
                  <td className="px-5 py-4 text-right"><Skeleton className="h-4 w-20 ml-auto" /></td>
                  {role === 'Admin' && <td className="px-5 py-4"><Skeleton className="h-4 w-12 ml-auto" /></td>}
                </tr>
              ))}
            </tbody>
          ) : (
            <motion.tbody variants={listContainer} initial="hidden" animate="show" className="divide-y divide-border">
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan={role === 'Admin' ? 6 : 5} className="p-0">
                    <EmptyState icon={SearchX} title="No transactions found" description="Try adjusting your search or clearing the filter." />
                  </td>
                </tr>
              ) : (
                currentItems.map((tx) => {
                  const catColors = CATEGORY_COLORS[tx.category] || CATEGORY_COLORS['Other'];
                  return (
                    <motion.tr variants={listItem} key={tx.id} className="group hover:bg-background/60 transition-colors">
                      <td className="whitespace-nowrap px-5 py-4 text-textMuted text-xs">{formatDate(tx.date)}</td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-textMain">{tx.description}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${catColors.bg} ${catColors.text}`}>
                          {tx.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          tx.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                        }`}>
                          {tx.type === 'income' ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                          {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className={`font-bold text-sm ${tx.type === 'income' ? 'text-success' : 'text-danger'}`}>
                          {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                        </span>
                      </td>
                      {role === 'Admin' && (
                        <td className="px-5 py-4 text-right">
                          <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => onEdit(tx)} className="p-1.5 rounded-lg text-textMuted hover:text-primary hover:bg-primary/10 transition-colors">
                              <Edit2 size={14} />
                            </button>
                            <button onClick={() => handleDelete(tx.id)} className="p-1.5 rounded-lg text-textMuted hover:text-danger hover:bg-danger/10 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      )}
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
