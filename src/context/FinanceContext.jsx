import React, { createContext, useState, useEffect, useMemo } from 'react';
import { initialTransactions } from '../utils/mockData';
import { useDebounce } from '../hooks/useDebounce';

export const FinanceContext = createContext(null);

// ─── Default Budgets ────────────────────────────────────────────────────────
const defaultBudgets = [
  { id: 'b1', category: 'Rent',          limit: 35000 },
  { id: 'b2', category: 'Groceries',     limit: 15000 },
  { id: 'b3', category: 'Dining',        limit: 6000  },
  { id: 'b4', category: 'Entertainment', limit: 3000  },
  { id: 'b5', category: 'Transport',     limit: 5000  },
  { id: 'b6', category: 'Utilities',     limit: 7000  },
];

// ─── Default Goals ───────────────────────────────────────────────────────────
const defaultGoals = [
  { id: 'g1', title: 'MacBook Pro M4',  emoji: '💻', targetAmount: 200000, currentAmount: 85000,  deadline: '2026-09-30', color: '#1a73e8' },
  { id: 'g2', title: 'Goa Vacation',    emoji: '🏖️', targetAmount: 50000,  currentAmount: 22000,  deadline: '2026-12-15', color: '#10b981' },
  { id: 'g3', title: 'Emergency Fund',  emoji: '🛡️', targetAmount: 300000, currentAmount: 120000, deadline: '2027-03-31', color: '#f59e0b' },
  { id: 'g4', title: 'New Bike',        emoji: '🏍️', targetAmount: 125000, currentAmount: 40000,  deadline: '2027-01-01', color: '#7c3aed' },
];

export const FinanceProvider = ({ children }) => {
  const [role, setRole]   = useState(() => localStorage.getItem('fintrack_role')  || 'Admin');
  const [theme, setTheme] = useState(() => localStorage.getItem('fintrack_theme') || 'light');

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fintrack_transactions_v2');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('fintrack_budgets');
    return saved ? JSON.parse(saved) : defaultBudgets;
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('fintrack_goals');
    return saved ? JSON.parse(saved) : defaultGoals;
  });

  // ── Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter,  setTypeFilter]  = useState('all');
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  useEffect(() => { const t = setTimeout(() => setIsLoading(false), 800); return () => clearTimeout(t); }, []);
  useEffect(() => { localStorage.setItem('fintrack_role',  role);  }, [role]);
  useEffect(() => {
    localStorage.setItem('fintrack_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  useEffect(() => { localStorage.setItem('fintrack_transactions_v2', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('fintrack_budgets', JSON.stringify(budgets)); }, [budgets]);
  useEffect(() => { localStorage.setItem('fintrack_goals',   JSON.stringify(goals));   }, [goals]);

  // ── Transaction CRUD
  const addTransaction    = (t)       => setTransactions(prev => [{ ...t, id: Date.now().toString() }, ...prev]);
  const editTransaction   = (id, upd) => setTransactions(prev => prev.map(t => t.id === id ? { ...upd, id } : t));
  const deleteTransaction = (id)      => setTransactions(prev => prev.filter(t => t.id !== id));

  // ── Budget CRUD
  const addBudget    = (b)       => setBudgets(prev => [{ ...b, id: Date.now().toString() }, ...prev]);
  const editBudget   = (id, upd) => setBudgets(prev => prev.map(b => b.id === id ? { ...upd, id } : b));
  const deleteBudget = (id)      => setBudgets(prev => prev.filter(b => b.id !== id));

  // ── Goal CRUD
  const addGoal    = (g)       => setGoals(prev => [{ ...g, id: Date.now().toString() }, ...prev]);
  const editGoal   = (id, upd) => setGoals(prev => prev.map(g => g.id === id ? { ...upd, id } : g));
  const deleteGoal = (id)      => setGoals(prev => prev.filter(g => g.id !== id));
  const addFundsToGoal = (id, amount) =>
    setGoals(prev => prev.map(g => g.id === id
      ? { ...g, currentAmount: Math.min(g.currentAmount + amount, g.targetAmount) }
      : g
    ));

  // ── Derived: available months
  const availableMonths = useMemo(() => {
    const seen = new Set(); const months = [];
    [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!seen.has(key)) { seen.add(key); months.push({ month: d.getMonth(), year: d.getFullYear(), key }); }
    });
    return months.reverse();
  }, [transactions]);

  // ── Derived: month-filtered transactions
  const monthFilteredTransactions = useMemo(() =>
    selectedMonth
      ? transactions.filter(t => { const d = new Date(t.date); return d.getMonth() === selectedMonth.month && d.getFullYear() === selectedMonth.year; })
      : transactions,
  [transactions, selectedMonth]);

  // ── Derived: fully filtered transactions (table)
  const filteredTransactions = useMemo(() =>
    monthFilteredTransactions
      .filter(t => typeFilter === 'all' || t.type === typeFilter)
      .filter(t =>
        t.description.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      )
      .sort((a, b) => new Date(b.date) - new Date(a.date)),
  [monthFilteredTransactions, typeFilter, debouncedSearchQuery]);

  return (
    <FinanceContext.Provider value={{
      role, setRole, theme, setTheme,
      transactions, monthFilteredTransactions, filteredTransactions,
      addTransaction, editTransaction, deleteTransaction,
      budgets, addBudget, editBudget, deleteBudget,
      goals, addGoal, editGoal, deleteGoal, addFundsToGoal,
      searchQuery, setSearchQuery, typeFilter, setTypeFilter,
      selectedMonth, setSelectedMonth, availableMonths,
      isLoading,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
