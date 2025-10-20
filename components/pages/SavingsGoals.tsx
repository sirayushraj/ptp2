import React, { useState } from 'react';
import { useData } from '../../context';
import { useNotification } from '../../components/shared/NotificationProvider';
import Card from '../shared/Card';
import ProgressBar from '../shared/ProgressBar';
import { PlusIcon, TrashIcon } from '../icons';
import SavingsGoalModal from '../shared/SavingsGoalModal';
import AddFundsModal from '../shared/AddFundsModal';
import DeleteConfirmModal from '../shared/DeleteConfirmModal';
import type { SavingsGoal } from '../../types';

const SavingsGoals: React.FC = () => {
  const { state, dispatch } = useData();
  const { addNotification } = useNotification();
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [isFundsModalOpen, setIsFundsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string } | null>(null);

  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

  const handleDelete = (id: string, name: string) => {
    setItemToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      dispatch({ type: 'DELETE_SAVINGS_GOAL', payload: itemToDelete.id });
      addNotification(`Savings goal "${itemToDelete.name}" deleted successfully`, 'success');
      setItemToDelete(null);
    }
  };

  const openAddFundsModal = (goal: SavingsGoal) => {
    setSelectedGoal(goal);
    setIsFundsModalOpen(true);
  };
  
  const closeFundsModal = () => {
    setSelectedGoal(null);
    setIsFundsModalOpen(false);
  }

  return (
    <>
      <div className="space-y-6 animate-fade-in-up">
        <div className="flex justify-end">
            <button onClick={() => setIsGoalModalOpen(true)} className="flex items-center gap-2 bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/80 transition-all transform hover:scale-105">
              <PlusIcon className="w-5 h-5" />
              <span>Add New Goal</span>
            </button>
        </div>
        {state.savingsGoals.length > 0 ? (
          <div className="space-y-6">
            {state.savingsGoals.map(goal => (
              <Card key={goal.id}>
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold">{goal.name}</h3>
                    <button 
                      onClick={() => handleDelete(goal.id, goal.name)} 
                      className="text-text-secondary/60 hover:text-danger transition-all duration-200 hover:scale-110 -mr-2 -mt-2 p-2"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="my-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-base font-medium text-accent-secondary">{formatCurrency(goal.currentAmount)}</span>
                    <span className="text-base font-medium text-text-secondary">{formatCurrency(goal.targetAmount)}</span>
                  </div>
                  <ProgressBar value={goal.currentAmount} max={goal.targetAmount} />
                </div>
                <button 
                  onClick={() => openAddFundsModal(goal)}
                  className="w-full bg-accent/10 hover:bg-accent/20 text-accent font-medium py-2 rounded-lg transition-all"
                >
                  Add Funds
                </button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <p className="text-text-secondary">No savings goals set yet. Add one to start saving!</p>
          </Card>
        )}
      </div>
      <SavingsGoalModal isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} />
      <AddFundsModal 
        isOpen={isFundsModalOpen} 
        onClose={closeFundsModal} 
        goal={selectedGoal} 
      />
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        itemName={itemToDelete?.name || ''}
        itemType="Savings Goal"
      />
    </>
  );
};

export default SavingsGoals;