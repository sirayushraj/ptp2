import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import { useData } from '../../context';
import { useNotification } from './NotificationProvider';
import type { Budget } from '../../types';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BudgetModal: React.FC<BudgetModalProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useData();
  const { addNotification } = useNotification();
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  
  const existingCategories = state.budgets.map(b => b.category);
  const availableCategories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Other'].filter(c => !existingCategories.includes(c));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (availableCategories.length === 0) return; // Should not happen if button is disabled
    
    const budgetAmount = parseFloat(amount);
    
    // Check if the budget amount exceeds monthly income
    if (budgetAmount > state.income) {
      const errorMessage = `Budget amount cannot exceed your monthly income of ₹${state.income.toLocaleString('en-IN')}.`;
      setError(errorMessage);
      addNotification('Budget exceeds monthly income. Please adjust the amount.', 'error');
      return;
    }
    
    const newBudget: Budget = {
      id: crypto.randomUUID(),
      category,
      amount: budgetAmount,
    };
    dispatch({ type: 'ADD_BUDGET', payload: newBudget });
    addNotification(`Budget for "${category}" added successfully`, 'success');
    onClose();
    // Reset form
    setAmount('');
    setError('');
    if(availableCategories.length > 1) {
        setCategory(availableCategories[1]); // Set to next available
    }
  };

  return (
    <Modal title="Add New Budget" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label htmlFor="budgetCategory" className="block text-sm font-medium text-text-secondary mb-1">Category</label>
            <select id="budgetCategory" value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none">
                {availableCategories.length > 0 ? 
                    availableCategories.map(cat => <option key={cat} value={cat}>{cat}</option>) :
                    <option disabled>No available categories</option>
                }
            </select>
             {availableCategories.length === 0 && <p className="text-xs text-text-secondary mt-1">You have already created a budget for all available categories.</p>}
        </div>
        <div>
            <label htmlFor="budgetAmount" className="block text-sm font-medium text-text-secondary mb-1">Budget Amount (₹)</label>
            <input 
              id="budgetAmount" 
              type="number" 
              value={amount} 
              onChange={(e) => {
                setAmount(e.target.value);
                setError(''); // Clear error when user changes amount
              }} 
              placeholder="e.g., 10000" 
              required 
              min="0" 
              className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"
            />
        </div>
        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-lg p-3">
            <p className="text-danger text-sm font-medium">Budget Limit Exceeded</p>
            <p className="text-danger text-xs mt-1">{error}</p>
          </div>
        )}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={availableCategories.length === 0}>Add Budget</Button>
        </div>
      </form>
    </Modal>
  );
};

export default BudgetModal;