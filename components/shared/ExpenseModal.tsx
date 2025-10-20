import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import { useData } from '../../context';
import { useNotification } from './NotificationProvider';
import type { Expense } from '../../types';

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useData();
  const { addNotification } = useNotification();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const expenseAmount = parseFloat(amount);
    const totalExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const newTotalExpenses = totalExpenses + expenseAmount;
    
    // Check if adding this expense would exceed the monthly income
    if (newTotalExpenses > state.income) {
      const errorMessage = `You cannot spend more than your monthly income of ₹${state.income.toLocaleString('en-IN')}. Current expenses: ₹${totalExpenses.toLocaleString('en-IN')}. This expense would bring your total to ₹${newTotalExpenses.toLocaleString('en-IN')}.`;
      setError(errorMessage);
      addNotification('Expense exceeds monthly income. Please adjust the amount.', 'error');
      return;
    }
    
    const newExpense: Omit<Expense, 'id'> = {
      name,
      amount: expenseAmount,
      date,
      category
    };
    dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
    addNotification(`Expense "${name}" added successfully`, 'success');
    onClose();
    setName('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setCategory('Food');
    setError('');
  };

  const categories = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Other'];

  return (
    <Modal title="Add New Expense" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Expense Name</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Groceries" required className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"/>
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-text-secondary mb-1">Amount (₹)</label>
          <input 
            id="amount" 
            type="number" 
            value={amount} 
            onChange={(e) => {
              setAmount(e.target.value);
              setError(''); // Clear error when user changes amount
            }} 
            placeholder="e.g., 1500" 
            required 
            min="0.01" 
            step="0.01" 
            className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"
          />
        </div>
        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-lg p-3">
            <p className="text-danger text-sm font-medium">Budget Limit Exceeded</p>
            <p className="text-danger text-xs mt-1">{error}</p>
          </div>
        )}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-text-secondary mb-1">Date</label>
          <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"/>
        </div>
        <div>
            <label htmlFor="category" className="block text-sm font-medium text-text-secondary mb-1">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit">Add Expense</Button>
        </div>
      </form>
    </Modal>
  );
};

export default ExpenseModal;