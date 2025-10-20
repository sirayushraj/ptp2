import React, { useState } from 'react';
import { useData } from '../../context';
import { useNotification } from '../../components/shared/NotificationProvider';
import Card from '../shared/Card';
import ProgressBar from '../shared/ProgressBar';
import { PlusIcon, TrashIcon } from '../icons';
import BudgetModal from '../shared/BudgetModal';
import DeleteConfirmModal from '../shared/DeleteConfirmModal';

const Budgets: React.FC = () => {
    const { state, dispatch } = useData();
    const { addNotification } = useNotification();
    const { budgets, expenses } = state;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string } | null>(null);

    const getSpentAmount = (category: string) => {
        return expenses
            .filter(e => e.category === category)
            .reduce((sum, e) => sum + e.amount, 0);
    };
    
    const handleDelete = (id: string, name: string) => {
        setItemToDelete({ id, name });
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            dispatch({ type: 'DELETE_BUDGET', payload: itemToDelete.id });
            addNotification(`Budget "${itemToDelete.name}" deleted successfully`, 'success');
            setItemToDelete(null);
        }
    };

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <>
        <div className="space-y-6 animate-fade-in-up">
             <div className="flex justify-end">
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/80 transition-all transform hover:scale-105">
                <PlusIcon className="w-5 h-5" />
                <span>Add Budget</span>
                </button>
            </div>
            {budgets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {budgets.map(budget => {
                        const spent = getSpentAmount(budget.category);
                        const isOverspent = spent > budget.amount;
                        return (
                            <Card key={budget.id}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold">{budget.category}</h3>
                                        <p className="text-sm text-text-secondary">Budget: {formatCurrency(budget.amount)}</p>
                                    </div>
                                    <button 
                                      onClick={() => handleDelete(budget.id, budget.category)} 
                                      className="text-text-secondary/60 hover:text-danger transition-all duration-200 hover:scale-110 -mr-2 -mt-2 p-2"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="my-3">
                                    <ProgressBar value={spent} max={budget.amount} />
                                    <div className="flex justify-between mt-1 text-sm">
                                        <span className="font-medium text-text-primary">Spent: {formatCurrency(spent)}</span>
                                        <span className={`font-medium ${isOverspent ? 'text-danger' : 'text-text-secondary'}`}>
                                            {isOverspent ? 'Overspent' : 'Remaining'}: {formatCurrency(budget.amount - spent)}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="text-center py-12">
                    <p className="text-text-secondary">No budgets set yet. Add one to start budgeting!</p>
                </Card>
            )}
        </div>
        <BudgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDelete}
          itemName={itemToDelete?.name || ''}
          itemType="Budget"
        />
        </>
    );
};

export default Budgets;