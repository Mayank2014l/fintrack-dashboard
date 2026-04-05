import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import TransactionsTable from './TransactionsTable';
import TransactionModal from './TransactionModal';
import { exportToCSV } from '../../utils/exportUtils';
import { Plus, Download, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const TransactionsView = () => {
  const { role, filteredTransactions, typeFilter, setTypeFilter } = useFinance();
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

  const filterTabs = [
    { key: 'all', label: 'All' },
    { key: 'income', label: 'Income' },
    { key: 'expense', label: 'Expense' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-textMain">Transactions</h1>
          <p className="text-sm text-textMuted mt-1">{filteredTransactions.length} records found</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => exportToCSV(filteredTransactions)}
            className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-textMain hover:bg-background transition-colors card-hover"
          >
            <Download size={15} /> Export CSV
          </button>
          {role === 'Admin' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity card-hover"
            >
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-surface border border-border rounded-xl p-1.5 w-fit">
        <SlidersHorizontal size={15} className="text-textMuted ml-1" />
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setTypeFilter(tab.key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
              typeFilter === tab.key
                ? 'bg-textMain text-surface dark:bg-primary dark:text-white shadow-sm'
                : 'text-textMuted hover:text-textMain'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <TransactionsTable onEdit={handleEdit} />

      {isModalOpen && (
        <TransactionModal isOpen={isModalOpen} onClose={handleClose} editingTx={editingTx} />
      )}
    </motion.div>
  );
};

export default TransactionsView;
