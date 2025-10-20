export interface Expense {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingCycle: 'monthly' | 'yearly';
  nextPaymentDate: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

export interface BillReminder {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  paid: boolean;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Budget {
    id: string;
    category: string;
    amount: number;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface UserProfile {
  hasCompletedOnboarding: boolean;
  monthlyIncome: number;
  financialGoals: string;
  riskTolerance: 'low' | 'medium' | 'high';
  investmentExperience: 'beginner' | 'intermediate' | 'expert';
  primaryFinancialConcern: string;
}

// Stock market data interfaces
export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  previousClose: number;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}