import React, { useState } from 'react';
import Modal from './Modal';
import { useData } from '../../context';
import type { TodoItem } from '../../types';

// Simple UUID generator for better browser compatibility
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

interface TodoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TodoModal: React.FC<TodoModalProps> = ({ isOpen, onClose }) => {
  const { dispatch } = useData();
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text || text.trim() === '') {
      return;
    }
    
    const trimmedText = text.trim();
    
    const newTodo: TodoItem = {
      id: generateId(),
      text: trimmedText,
      completed: false,
    };
    
    dispatch({ type: 'ADD_TODO', payload: newTodo });
    onClose();
    // Reset form
    setText('');
  };

  return (
    <Modal title="Add New Todo" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="text" className="block text-sm font-medium text-text-secondary mb-1">Todo Description</label>
          <input 
            id="text" 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="e.g., Review investment portfolio" 
            required 
            className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"
          />
        </div>
        <div className="flex justify-end pt-2">
          <button type="submit" className="bg-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-accent/80 transition-all transform hover:scale-105">
            Add Todo
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TodoModal;