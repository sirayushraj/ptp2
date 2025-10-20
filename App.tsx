import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './components/pages/Dashboard';
import Expenses from './components/pages/Expenses';
import Subscriptions from './components/pages/Subscriptions';
import SavingsGoals from './components/pages/SavingsGoals';
import Reminders from './components/pages/Reminders';
import TodoList from './components/pages/TodoList';
import Chatbot from './components/pages/Chatbot';
import Budgets from './components/pages/Budgets';
import Login from './components/pages/Login';
import Onboarding from './components/pages/Onboarding';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Calculators from './components/pages/Calculators';
import Stocks from './components/pages/Stocks';
import ApiTest from './components/pages/ApiTest';
import DataDemo from './components/pages/DataDemo';
import ThemeSelection from './components/pages/ThemeSelection';
import { ThemeProvider } from './context/themeContext';
import { useData } from './context';
import { useNotification } from './components/shared/NotificationProvider';
import { isReminderDue, formatReminderMessage, shouldNotifyAboutReminder } from './services/reminderService';
import { requestNotificationPermission, showBrowserNotification, showAppNotification } from './services/notificationService';

// Component to handle reminder notifications
const ReminderNotifier: React.FC = () => {
  const { state } = useData();
  const { addNotification } = useNotification();
  
  useEffect(() => {
    // Request notification permission when app loads
    requestNotificationPermission();
    
    // Check for due reminders periodically
    const checkReminders = () => {
      // Get stored last notified times
      const lastNotified = JSON.parse(localStorage.getItem('reminderNotifications') || '{}');
      const newLastNotified = { ...lastNotified };
      let hasNewNotifications = false;
      
      state.billReminders.forEach(reminder => {
        if (isReminderDue(reminder) && shouldNotifyAboutReminder(reminder, lastNotified)) {
          const message = formatReminderMessage(reminder);
          
          // Show browser notification
          showBrowserNotification('Bill Reminder', {
            body: message,
            tag: `reminder-${reminder.id}`
          });
          
          // Show app notification
          showAppNotification(addNotification, message, 'warning');
          
          // Update last notified time
          newLastNotified[reminder.id] = Date.now();
          hasNewNotifications = true;
        }
      });
      
      // Save updated notification times
      if (hasNewNotifications) {
        localStorage.setItem('reminderNotifications', JSON.stringify(newLastNotified));
      }
    };
    
    // Check immediately on load
    checkReminders();
    
    // Check every minute
    const interval = setInterval(checkReminders, 60000);
    
    return () => clearInterval(interval);
  }, [state.billReminders, addNotification]);
  
  return null;
};

const AppContent: React.FC = () => {
  return (
    <>
      <ReminderNotifier />
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="budgets" element={<Budgets />} />
            <Route path="goals" element={<SavingsGoals />} />
            <Route path="reminders" element={<Reminders />} />
            <Route path="stocks" element={<Stocks />} />
            <Route path="calculators" element={<Calculators />} />
            <Route path="todo" element={<TodoList />} />
            <Route path="chatbot" element={<Chatbot />} />
            <Route path="api-test" element={<ApiTest />} />
            <Route path="data-demo" element={<DataDemo />} />
            <Route path="themes" element={<ThemeSelection />} />
          </Route>
        </Routes>
      </HashRouter>
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;