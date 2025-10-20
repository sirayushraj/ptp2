import React, { useState, useEffect } from 'react';
import { useData } from '../../context';
import Card from '../shared/Card';
import ProgressBar from '../shared/ProgressBar';
import BarChart from '../shared/BarChart';
import { Link } from 'react-router-dom';
import { EditIcon } from '../icons';
import IncomeModal from '../shared/IncomeModal';
// Import the stock service (now using a free API that works with static hosting)
import { getMarketIndices, type MarketIndex } from '../../services/stockService';

const Dashboard: React.FC = () => {
  const { state } = useData();
  const { expenses, savingsGoals, billReminders, income } = state;
  const [isIncomeModalOpen, setIncomeModalOpen] = useState(false);
  const [marketIndices, setMarketIndices] = useState<MarketIndex[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [weeklyFinancialData, setWeeklyFinancialData] = useState<{ day: string; income: number; expenses: number; remaining: number; date: string }[]>([]);

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalSaved = savingsGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const upcomingReminders = billReminders.filter(r => !r.paid).slice(0, 3);

  // Calculate weekly financial data
  useEffect(() => {
    const calculateWeeklyFinancialData = () => {
      const today = new Date();
      const weekDays = [];
      
      // Calculate total expenses for the week
      let weeklyExpenses = 0;
      state.expenses.forEach(expense => {
        const expenseDate = expense.date;
        const expenseDateObj = new Date(expenseDate);
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - 6);
        
        // Check if expense is within the last 7 days
        if (expenseDateObj >= startDate && expenseDateObj <= today) {
          weeklyExpenses += expense.amount;
        }
      });
      
      // Calculate remaining funds for the week
      const weeklyRemaining = income - weeklyExpenses;
      
      // Generate last 7 days starting from Monday
      // Find the most recent Monday
      const currentDay = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
      const daysSinceMonday = currentDay === 0 ? 6 : currentDay - 1; // If Sunday, go back 6 days to get to Monday
      const mostRecentMonday = new Date(today);
      mostRecentMonday.setDate(today.getDate() - daysSinceMonday);
      
      // Generate 7 days starting from Monday
      for (let i = 0; i < 7; i++) {
        const date = new Date(mostRecentMonday);
        date.setDate(mostRecentMonday.getDate() + i);
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dateStr = date.toISOString().split('T')[0];
        
        // Calculate daily expenses
        let dailyExpenses = 0;
        state.expenses.forEach(expense => {
          if (expense.date === dateStr) {
            dailyExpenses += expense.amount;
          }
        });
        
        weekDays.push({ 
          day, 
          date: dateStr, 
          income: income, // Use full monthly income for each day
          expenses: dailyExpenses, 
          remaining: weeklyRemaining // Use weekly remaining for all days
        });
      }
      
      setWeeklyFinancialData(weekDays);
    };
    
    calculateWeeklyFinancialData();
  }, [expenses, income]);

  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

  // Format numbers for market display with currency
  const formatMarketNumber = (num: number, currency: string = 'INR') => {
    if (currency === 'INR') {
      if (num >= 10000000) {
        return (num / 10000000).toFixed(2) + 'Cr';
      } else if (num >= 100000) {
        return (num / 100000).toFixed(2) + 'L';
      } else {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num);
      }
    } else {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
    }
  };

  // Fetch market data
  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        setLoading(true);
        setError(null);
        const indices = await getMarketIndices();
        setMarketIndices(indices);
      } catch (error) {
        console.error('Error fetching market data:', error);
        setError('Failed to load market data. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchMarketData();
  }, []);

  return (
    <>
    <div className="space-y-6 animate-fade-in-up">
      <h1 className="text-3xl font-bold text-text-primary">Welcome Back!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="!p-0">
            <div className="p-4 sm:p-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-md font-medium text-text-secondary">Monthly Income</h3>
                    <button onClick={() => setIncomeModalOpen(true)} className="text-text-secondary hover:text-accent transition-colors">
                        <EditIcon className="w-4 h-4" />
                    </button>
                </div>
                <p className="text-2xl font-bold">{formatCurrency(income)}</p>
            </div>
        </Card>
        <Card className="!p-0"><div className="p-4 sm:p-6"><h3 className="text-md font-medium text-text-secondary">Total Expenses (This Month)</h3><p className="text-2xl font-bold text-danger">{formatCurrency(totalExpenses)}</p></div></Card>
        <Card className="!p-0"><div className="p-4 sm:p-6"><h3 className="text-md font-medium text-text-secondary">Savings Progress</h3><p className="text-2xl font-bold text-accent-secondary">{formatCurrency(totalSaved)}</p></div></Card>
        <Card className="!p-0"><div className="p-4 sm:p-6"><h3 className="text-md font-medium text-text-secondary">Remaining Funds</h3><p className="text-2xl font-bold">{formatCurrency(income - totalExpenses)}</p></div></Card>
      </div>

      {/* Weekly Financial Chart */}
      <Card title="Expenses" className="!p-0">
        <BarChart data={weeklyFinancialData} title="Expenses" type="enhanced" maxValue={income} />
        <div className="p-4 text-center text-sm text-text-secondary border-t border-border">
          <Link to="/expenses" className="text-accent hover:underline">
            View all expenses
          </Link>
        </div>
      </Card>

      {/* Market Indices Section */}
      <Card title="Global Market Indices" className="!p-0">
        {loading ? (
          <div className="p-6 text-center text-text-secondary">Loading market data...</div>
        ) : error ? (
          <div className="p-6 text-center text-danger">
            <p>{error}</p>
          </div>
        ) : marketIndices.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-text-secondary">Index</th>
                  <th className="text-right p-4 font-medium text-text-secondary">Price</th>
                  <th className="text-right p-4 font-medium text-text-secondary">Change</th>
                </tr>
              </thead>
              <tbody>
                {marketIndices.map((index) => (
                  <tr key={index.symbol} className="border-b border-border last:border-0 hover:bg-white/5">
                    <td className="p-4">
                      <div>
                        <div className="font-medium">{index.name}</div>
                        <div className="text-sm text-text-secondary">{index.symbol}</div>
                      </div>
                    </td>
                    <td className="p-4 text-right font-medium">
                      {formatMarketNumber(index.price, index.currency)}
                    </td>
                    <td className="p-4 text-right">
                      <span className={`font-medium ${index.change >= 0 ? 'text-success' : 'text-danger'}`}>
                        {index.change >= 0 ? '+' : ''}{formatMarketNumber(index.change, index.currency)} 
                        ({index.change >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%)
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-center text-text-secondary">
            No market data available.
          </div>
        )}
        <div className="p-4 text-center text-sm text-text-secondary border-t border-border bg-red-500/10">
          <p className="text-red-500 text-xs mb-2">Note: Prices are shown in USD ($) due to API provider limitations. This is not a reflection of actual currency conversion rates.</p>
          <Link to="/stocks" className="text-accent hover:underline">
            View more stocks and market data
          </Link>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Savings Goals">
          <div className="space-y-4">
            {savingsGoals.slice(0, 3).map(goal => (
              <div key={goal.id}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-text-primary">{goal.name}</span>
                  <span className="text-sm font-medium text-text-secondary">{formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}</span>
                </div>
                <ProgressBar value={goal.currentAmount} max={goal.targetAmount} />
              </div>
            ))}
             {savingsGoals.length > 3 && <Link to="/goals" className="text-accent hover:underline font-medium mt-4 inline-block">View all goals</Link>}
          </div>
        </Card>

        <Card title="Upcoming Bill Reminders">
          <ul className="space-y-3">
            {upcomingReminders.length > 0 ? upcomingReminders.map(reminder => (
              <li key={reminder.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{reminder.name}</p>
                  <p className="text-sm text-text-secondary">Due: {new Date(reminder.dueDate).toLocaleDateString()}</p>
                </div>
                <p className="font-bold">{formatCurrency(reminder.amount)}</p>
              </li>
            )) : <p className="text-text-secondary">No upcoming bills. You're all caught up!</p>}
             {billReminders.length > 3 && <Link to="/reminders" className="text-accent hover:underline font-medium mt-2 inline-block">View all reminders</Link>}
          </ul>
        </Card>
      </div>
    </div>
    <IncomeModal isOpen={isIncomeModalOpen} onClose={() => setIncomeModalOpen(false)} />
    </>
  );
};

export default Dashboard;