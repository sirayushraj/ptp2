import React, { useState } from 'react';
import { useData } from '../../context';
import { useNotification } from '../../components/shared/NotificationProvider';
import Card from '../shared/Card';
import { PlusIcon, TrashIcon } from '../icons';
import type { TodoItem } from '../../types';
import DeleteConfirmModal from '../shared/DeleteConfirmModal';
import TodoModal from '../shared/TodoModal';

const TodoList: React.FC = () => {
  const { state, dispatch } = useData();
  const { addNotification } = useNotification();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string } | null>(null);

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const handleDelete = (id: string, name: string) => {
    setItemToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      dispatch({ type: 'DELETE_TODO', payload: itemToDelete.id });
      addNotification(`Todo "${itemToDelete.name}" deleted successfully`, 'success');
      setItemToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <Card className="!p-0">
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-border">
          <h2 className="text-xl font-bold text-text-primary">Financial To-Do List</h2>
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="flex items-center gap-2 bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/80 transition-all transform hover:scale-105"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Add Todo</span>
          </button>
        </div>
        {state.todos.length > 0 ? (
        <ul className="space-y-3">
          {state.todos.map(todo => (
            <li key={todo.id} className="flex items-center p-2 rounded-md transition-colors hover:bg-white/10">
              <input
                type="checkbox"
                id={`todo-${todo.id}`}
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="appearance-none h-5 w-5 rounded-md border-2 border-border checked:bg-accent checked:border-transparent focus:ring-2 focus:ring-accent/50 transition-all cursor-pointer"
              />
              <label htmlFor={`todo-${todo.id}`} className={`ml-3 text-text-primary cursor-pointer flex-1 ${todo.completed ? 'line-through text-text-secondary' : ''}`}>
                {todo.text}
              </label>
              <button onClick={() => handleDelete(todo.id, todo.text)} className="ml-4 text-text-secondary/60 hover:text-danger transition-all duration-200 hover:scale-110">
                <TrashIcon className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>
        ) : (
            <p className="p-6 text-text-secondary text-center">Your to-do list is empty. Add a task to get started!</p>
        )}
      </Card>
      <TodoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        itemName={itemToDelete?.name || ''}
        itemType="Todo"
      />
    </div>
  );
};

export default TodoList;