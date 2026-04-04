import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import TransactionsTable from './TransactionsTable';
import TransactionModal from './TransactionModal';
import { exportToCSV } from '../../utils/exportUtils';
import { Plus, Download } from 'lucide-react';

const TransactionsView = () => {
  const { role, filteredTransactions } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingTx(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-textMain">Transactions</h1>
          <p className="text-sm text-textMuted mt-1">Manage your income and expenses</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => exportToCSV(filteredTransactions)}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-textMain hover:bg-background transition-colors"
          >
            <Download size={16} /> Export
          </button>
          {role === 'Admin' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primaryHover transition-colors"
            >
              <Plus size={16} /> Add New
            </button>
          )}
        </div>
      </div>

      <TransactionsTable onEdit={handleEdit} />

      {isModalOpen && (
        <TransactionModal 
          isOpen={isModalOpen} 
          onClose={handleClose} 
          editingTx={editingTx} 
        />
      )}
    </div>
  );
};

export default TransactionsView;
