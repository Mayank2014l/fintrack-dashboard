import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const TransactionsTable = ({ onEdit }) => {
  const { filteredTransactions, deleteTransaction, role } = useFinance();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      toast.success('Transaction deleted');
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div className="rounded-xl border border-border bg-surface shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-textMain relative">
          <thead className="bg-background text-xs uppercase text-textMuted border-b border-border">
            <tr>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Description</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Amount</th>
              {role === 'Admin' && <th className="px-6 py-4 font-medium text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={role === 'Admin' ? 5 : 4} className="px-6 py-8 text-center text-textMuted">
                  No transactions found matching your criteria.
                </td>
              </tr>
            ) : (
              currentItems.map((tx) => (
                <tr key={tx.id} className="hover:bg-background/50 transition-colors group">
                  <td className="whitespace-nowrap px-6 py-4 text-textMuted">{formatDate(tx.date)}</td>
                  <td className="px-6 py-4 font-medium">{tx.description}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-border px-2.5 py-1 text-xs font-medium text-textMuted dark:text-textMain">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 font-medium">
                      {tx.type === 'income' ? (
                        <span className="flex items-center text-success"><ArrowUpRight size={14}/> {formatCurrency(tx.amount)}</span>
                      ) : (
                        <span className="flex items-center text-danger"><ArrowDownRight size={14}/> {formatCurrency(tx.amount)}</span>
                      )}
                    </div>
                  </td>
                  {role === 'Admin' && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(tx)} className="p-1.5 text-textMuted hover:text-primary rounded-md hover:bg-primary/10 transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(tx.id)} className="p-1.5 text-textMuted hover:text-danger rounded-md hover:bg-danger/10 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border bg-background px-6 py-3">
          <span className="text-sm text-textMuted">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} entries
          </span>
          <div className="flex items-center gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-1 rounded bg-surface border border-border hover:bg-border disabled:opacity-50 transition-colors text-textMain"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm font-medium text-textMain px-2">{currentPage} / {totalPages}</span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-1 rounded bg-surface border border-border hover:bg-border disabled:opacity-50 transition-colors text-textMain"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsTable;
