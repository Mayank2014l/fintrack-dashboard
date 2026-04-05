import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import TransactionsTable from './TransactionsTable';
import TransactionModal from './TransactionModal';
import { exportToCSV } from '../../utils/exportUtils';
import { Plus, Download, SlidersHorizontal, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';

const TransactionsView = ({ onEditTx }) => {
  const { role, filteredTransactions, typeFilter, setTypeFilter, searchQuery, setSearchQuery } = useFinance();

  const handleEdit = (tx) => {
    onEditTx(tx);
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
              onClick={() => onEditTx()}
              className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity card-hover"
            >
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-background border border-border rounded-2xl p-1 w-fit shadow-sm">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setTypeFilter(tab.key)}
              className={`rounded-xl px-5 py-2 text-sm font-bold transition-all duration-300 ${
                typeFilter === tab.key
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'text-textMuted hover:text-textMain hover:bg-background'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative group max-w-md w-full">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search size={18} className="text-textMuted group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search description or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-background border border-border rounded-2xl py-3 pl-12 pr-12 text-sm text-textMain outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-4 flex items-center text-textMuted hover:text-danger transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <TransactionsTable onEdit={handleEdit} />
    </motion.div>
  );
};

export default TransactionsView;
