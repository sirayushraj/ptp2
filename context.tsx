import React, { createContext, useReducer, useContext, ReactNode, useEffect } from 'react';
import { Expense, Subscription, SavingsGoal, BillReminder, TodoItem, Budget, UserProfile } from './types';

type State = {
  expenses: Expense[];
  subscriptions: Subscription[];
  savingsGoals: SavingsGoal[];
  billReminders: BillReminder[];
  todos: TodoItem[];
  budgets: Budget[];
  income: number;
  isAuthenticated: boolean;
  userProfile: UserProfile;
};

type Action =
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'ADD_SUBSCRIPTION'; payload: Subscription }
  | { type: 'DELETE_SUBSCRIPTION'; payload: string }
  | { type: 'ADD_SAVINGS_GOAL'; payload: SavingsGoal }
  | { type: 'DELETE_SAVINGS_GOAL'; payload: string }
  | { type: 'UPDATE_SAVINGS_GOAL_AMOUNT'; payload: { id: string; amount: number } }
  | { type: 'ADD_REMINDER'; payload: BillReminder }
  | { type: 'DELETE_REMINDER'; payload: string }
  | { type: 'PAY_REMINDER'; payload: string }
  | { type: 'ADD_BUDGET'; payload: Budget }
  | { type: 'DELETE_BUDGET'; payload: string }
  | { type: 'ADD_TODO'; payload: TodoItem }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'SET_INCOME'; payload: number }
  | { type: 'LOGIN' }
  | { type: 'LOGOUT' }
  | { type: 'COMPLETE_ONBOARDING'; payload: UserProfile };

const initialState: State = {
  expenses: [],
  subscriptions: [],
  savingsGoals: [],
  billReminders: [],
  todos: [],
  budgets: [],
  income: 50000,
  isAuthenticated: false,
  userProfile: {
    hasCompletedOnboarding: false,
    monthlyIncome: 0,
    financialGoals: '',
    riskTolerance: 'medium',
    investmentExperience: 'beginner',
    primaryFinancialConcern: ''
  }
};

const DataContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined);

// Load state from localStorage
const loadState = (): State => {
  try {
    const serializedState = localStorage.getItem('fintrackState');
    if (serializedState === null) {
      return initialState;
    }
    const parsedState = JSON.parse(serializedState);
    
    // Merge the parsed state with initial state, ensuring arrays are properly handled
    const mergedState = {
      ...initialState,
      ...parsedState,
      // Ensure todos is properly merged
      todos: Array.isArray(parsedState.todos) ? parsedState.todos : initialState.todos,
      // Ensure other arrays are properly merged
      expenses: Array.isArray(parsedState.expenses) ? parsedState.expenses : initialState.expenses,
      subscriptions: Array.isArray(parsedState.subscriptions) ? parsedState.subscriptions : initialState.subscriptions,
      savingsGoals: Array.isArray(parsedState.savingsGoals) ? parsedState.savingsGoals : initialState.savingsGoals,
      billReminders: Array.isArray(parsedState.billReminders) ? parsedState.billReminders : initialState.billReminders,
      budgets: Array.isArray(parsedState.budgets) ? parsedState.budgets : initialState.budgets
    };
    
    return mergedState;
  } catch (err) {
    console.error('Could not load state from localStorage:', err);
    return initialState;
  }
};

// Save state to localStorage
const saveState = (state: State) => {
  try {
    const stateToSave = {
      ...state,
      // We don't want to persist authentication state
      isAuthenticated: false
    };
    const serializedState = JSON.stringify(stateToSave);
    localStorage.setItem('fintrackState', serializedState);
  } catch (err) {
    console.error('Could not save state to localStorage:', err);
  }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false };
    case 'SET_INCOME':
        return { ...state, income: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { 
        ...state, 
        userProfile: { ...action.payload, hasCompletedOnboarding: true },
        income: action.payload.monthlyIncome
      };
    
    // Expenses
    case 'ADD_EXPENSE':
      // Check if adding this expense would exceed the monthly income
      const totalExpensesWithNew = state.expenses.reduce((sum, exp) => sum + exp.amount, 0) + action.payload.amount;
      if (totalExpensesWithNew > state.income) {
        console.warn('Cannot add expense: Would exceed monthly income');
        return state; // Don't add the expense
      }
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'DELETE_EXPENSE':
      console.log('Deleting expense with ID:', action.payload);
      const updatedExpenses = state.expenses.filter(item => item.id !== action.payload);
      console.log('Updated expenses array:', updatedExpenses);
      return { ...state, expenses: updatedExpenses };

    // Subscriptions
    case 'ADD_SUBSCRIPTION':
      return { ...state, subscriptions: [action.payload, ...state.subscriptions] };
    case 'DELETE_SUBSCRIPTION':
      console.log('Deleting subscription with ID:', action.payload);
      const updatedSubscriptions = state.subscriptions.filter(item => item.id !== action.payload);
      console.log('Updated subscriptions array:', updatedSubscriptions);
      return { ...state, subscriptions: updatedSubscriptions };

    // Savings Goals
    case 'ADD_SAVINGS_GOAL':
      return { ...state, savingsGoals: [action.payload, ...state.savingsGoals] };
    case 'DELETE_SAVINGS_GOAL':
        console.log('Deleting savings goal with ID:', action.payload);
        const updatedSavingsGoals = state.savingsGoals.filter(item => item.id !== action.payload);
        console.log('Updated savings goals array:', updatedSavingsGoals);
        return { ...state, savingsGoals: updatedSavingsGoals };
    case 'UPDATE_SAVINGS_GOAL_AMOUNT':
        const goalToUpdate = state.savingsGoals.find(g => g.id === action.payload.id);
        if (!goalToUpdate) return state;

        // Check if adding this contribution would exceed the monthly income
        const totalExpensesForSavings = state.expenses.reduce((sum, exp) => sum + exp.amount, 0) + action.payload.amount;
        if (totalExpensesForSavings > state.income) {
          console.warn('Cannot add savings contribution: Would exceed monthly income');
          return state; // Don't add the contribution
        }
        
        // Check if there are enough remaining funds
        const currentExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        const remainingFunds = state.income - currentExpenses;
        if (action.payload.amount > remainingFunds) {
          console.warn('Cannot add savings contribution: Not enough remaining funds');
          return state; // Don't add the contribution
        }
        
        // Check if this contribution would exceed the goal target
        const newGoalAmount = goalToUpdate.currentAmount + action.payload.amount;
        if (newGoalAmount > goalToUpdate.targetAmount) {
          console.warn('Cannot add savings contribution: Would exceed goal target');
          return state; // Don't add the contribution
        }

        const newExpenseForGoal: Expense = {
            id: crypto.randomUUID(),
            name: `Contribution to ${goalToUpdate.name}`,
            category: 'Savings',
            amount: action.payload.amount,
            date: new Date().toISOString().split('T')[0],
        };
        return {
            ...state,
            savingsGoals: state.savingsGoals.map(goal =>
                goal.id === action.payload.id
                    ? { ...goal, currentAmount: goal.currentAmount + action.payload.amount }
                    : goal
            ),
            expenses: [newExpenseForGoal, ...state.expenses],
        };
    
    // Reminders
    case 'ADD_REMINDER':
        return { ...state, billReminders: [action.payload, ...state.billReminders] };
    case 'DELETE_REMINDER':
        console.log('Deleting reminder with ID:', action.payload);
        const updatedReminders = state.billReminders.filter(item => item.id !== action.payload);
        console.log('Updated reminders array:', updatedReminders);
        return { ...state, billReminders: updatedReminders };
    case 'PAY_REMINDER':
        const reminderToPay = state.billReminders.find(r => r.id === action.payload);
        if (!reminderToPay || reminderToPay.paid) return state;

        // Check if paying this reminder would exceed the monthly income
        const totalExpensesForReminder = state.expenses.reduce((sum, exp) => sum + exp.amount, 0) + reminderToPay.amount;
        if (totalExpensesForReminder > state.income) {
          console.warn('Cannot pay reminder: Would exceed monthly income');
          return state; // Don't pay the reminder
        }

        const newExpense: Expense = {
            id: crypto.randomUUID(),
            name: reminderToPay.name,
            category: 'Bills',
            amount: reminderToPay.amount,
            date: new Date().toISOString().split('T')[0],
        };
        return {
            ...state,
            billReminders: state.billReminders.map(reminder =>
                reminder.id === action.payload ? { ...reminder, paid: true } : reminder
            ),
            expenses: [newExpense, ...state.expenses],
        };

    // Budgets
    case 'ADD_BUDGET':
        // Check if the budget amount exceeds monthly income
        if (action.payload.amount > state.income) {
          console.warn('Cannot add budget: Amount exceeds monthly income');
          return state; // Don't add the budget
        }
        return { ...state, budgets: [action.payload, ...state.budgets] };
    case 'DELETE_BUDGET':
        console.log('Deleting budget with ID:', action.payload);
        const updatedBudgets = state.budgets.filter(item => item.id !== action.payload);
        console.log('Updated budgets array:', updatedBudgets);
        return { ...state, budgets: updatedBudgets };
    
    // To-Do
    case 'ADD_TODO':
        return { ...state, todos: [action.payload, ...state.todos] };
    case 'DELETE_TODO':
        const updatedTodos = state.todos.filter(item => item.id !== action.payload);
        return { ...state, todos: updatedTodos };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        ),
      };

    default:
      return state;
  }
};

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState, loadState);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <DataContext.Provider value={{ state, dispatch }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};