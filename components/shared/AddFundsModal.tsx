import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import { useData } from '../../context';
import { useNotification } from './NotificationProvider';
import type { SavingsGoal } from '../../types';

interface AddFundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoal | null;
}

const AddFundsModal: React.FC<AddFundsModalProps> = ({ isOpen, onClose, goal }) => {
  const { state, dispatch } = useData();
  const { addNotification } = useNotification();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal) {
      const amountToAdd = parseFloat(amount);
      if (!isNaN(amountToAdd) && amountToAdd > 0) {
        // Calculate remaining funds
        const totalExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        const remainingFunds = state.income - totalExpenses;
        
        // Check if there are enough funds
        if (amountToAdd > remainingFunds) {
          const errorMessage = `Not enough funds. You only have ₹${remainingFunds.toLocaleString('en-IN')} remaining after expenses. This contribution would require ₹${amountToAdd.toLocaleString('en-IN')}.`;
          setError(errorMessage);
          addNotification('Not enough funds for this contribution.', 'error');
          return;
        }
        
        // Check if this contribution would exceed the goal target
        const currentGoalAmount = goal.currentAmount;
        const newGoalAmount = currentGoalAmount + amountToAdd;
        if (newGoalAmount > goal.targetAmount) {
          const excessAmount = newGoalAmount - goal.targetAmount;
          const errorMessage = `This contribution would exceed your goal target by ₹${excessAmount.toLocaleString('en-IN')}. Maximum contribution allowed: ₹${(goal.targetAmount - currentGoalAmount).toLocaleString('en-IN')}.`;
          setError(errorMessage);
          addNotification('Contribution exceeds goal target.', 'error');
          return;
        }
        
        dispatch({ type: 'UPDATE_SAVINGS_GOAL_AMOUNT', payload: { id: goal.id, amount: amountToAdd } });
        addNotification(`Funds added to "${goal.name}" successfully`, 'success');
        onClose();
        setAmount('');
        setError('');
      }
    }
  };
  
  if (!goal) return null;

  return (
    <Modal title={`Add Funds to "${goal.name}"`} isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="fundAmount" className="block text-sm font-medium text-text-secondary mb-1">Amount to Add (₹)</label>
          <input 
            id="fundAmount" 
            type="number" 
            value={amount} 
            onChange={(e) => {
              setAmount(e.target.value);
              setError(''); // Clear error when user changes amount
            }} 
            placeholder="e.g., 5000" 
            required 
            min="1" 
            className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"
          />
        </div>
        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-lg p-3">
            <p className="text-danger text-sm font-medium">Contribution Limit Exceeded</p>
            <p className="text-danger text-xs mt-1">{error}</p>
          </div>
        )}
        <div className="flex justify-end pt-2">
          <Button type="submit">Add Funds</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddFundsModal;