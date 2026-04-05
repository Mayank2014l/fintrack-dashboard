import React, { useState, useEffect } from 'react';
import { useFinance } from '../../hooks/useFinance';
import { CATEGORIES } from '../../utils/mockData';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

const TransactionModal = ({ isOpen, onClose, editingTx }) => {
  const { addTransaction, editTransaction } = useFinance();
  
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: CATEGORIES.expense[0],
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  useEffect(() => {
    if (editingTx) {
      setFormData(prev => ({
        ...prev,
        ...editingTx,
        date: editingTx.date ? editingTx.date.split('T')[0] : prev.date,
        category: editingTx.type ? CATEGORIES[editingTx.type][0] : (editingTx.category || prev.category)
      }));
    }
  }, [editingTx]);

  // Handle Type Change to Reset Category
  const handleTypeChange = (type) => {
    setFormData({ ...formData, type, category: CATEGORIES[type][0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) {
      toast.error('Amount and Description are required');
      return;
    }

    const txData = {
      ...formData,
      amount: Number(formData.amount),
      date: new Date(formData.date).toISOString()
    };

    if (editingTx) {
      editTransaction(editingTx.id, txData);
      toast.success('Transaction updated');
    } else {
      addTransaction(txData);
      toast.success('Transaction added');
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-xl bg-surface shadow-xl flex flex-col m-auto animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-semibold text-textMain">{editingTx ? 'Edit Transaction' : 'New Transaction'}</h2>
          <button onClick={onClose} className="text-textMuted hover:text-textMain"><X size={20} /></button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="flex gap-4">
            <label className="flex-1 cursor-pointer">
              <input type="radio" className="peer sr-only" name="type" checked={formData.type === 'income'} onChange={() => handleTypeChange('income')} />
              <div className="rounded-lg border border-border bg-background py-2 text-center text-sm font-medium peer-checked:border-success peer-checked:bg-success/10 peer-checked:text-success hover:bg-border transition-colors text-textMain">Income</div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input type="radio" className="peer sr-only" name="type" checked={formData.type === 'expense'} onChange={() => handleTypeChange('expense')} />
              <div className="rounded-lg border border-border bg-background py-2 text-center text-sm font-medium peer-checked:border-danger peer-checked:bg-danger/10 peer-checked:text-danger hover:bg-border transition-colors text-textMain">Expense</div>
            </label>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Amount (₹)</label>
            <input 
              type="number" step="0.01" value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              placeholder="0.00"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            >
              {CATEGORIES[formData.type].map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Date</label>
            <input 
              type="date" value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">Description</label>
            <input 
              type="text" value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-textMain focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              placeholder="e.g. Monthly Groceries"
            />
          </div>

          <div className="mt-8 flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-textMuted hover:bg-background hover:text-textMain transition-colors">Cancel</button>
            <button type="submit" className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-primaryHover transition-colors">{editingTx ? 'Save Changes' : 'Add Transaction'}</button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
