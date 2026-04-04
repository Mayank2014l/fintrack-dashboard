import React, { createContext, useState, useEffect } from 'react';
import { initialTransactions } from '../utils/mockData';

export const FinanceContext = createContext(null);

export const FinanceProvider = ({ children }) => {
  const [role, setRole] = useState(() => localStorage.getItem('fintrack_role') || 'Admin');
  const [theme, setTheme] = useState(() => localStorage.getItem('fintrack_theme') || 'light');
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fintrack_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('fintrack_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('fintrack_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => {
    setTransactions(prev => [{ ...t, id: Date.now().toString() }, ...prev]);
  };

  const editTransaction = (id, updated) => {
    setTransactions(prev => prev.map(t => (t.id === id ? { ...updated, id } : t)));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const filteredTransactions = transactions
    .filter(t => typeFilter === 'all' || t.type === typeFilter)
    .filter(t =>
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <FinanceContext.Provider value={{
      role, setRole,
      theme, setTheme,
      transactions,
      addTransaction,
      editTransaction,
      deleteTransaction,
      searchQuery, setSearchQuery,
      typeFilter, setTypeFilter,
      filteredTransactions
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
