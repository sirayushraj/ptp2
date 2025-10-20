import { type BillReminder } from '../types';

// Check if a reminder is due today or overdue
export const isReminderDue = (reminder: BillReminder): boolean => {
  if (reminder.paid) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Set to start of day for comparison
  
  const dueDate = new Date(reminder.dueDate);
  dueDate.setHours(0, 0, 0, 0); // Set to start of day for comparison
  
  return dueDate <= today;
};

// Check if a reminder is due within the next few days
export const isReminderDueSoon = (reminder: BillReminder, days: number = 3): boolean => {
  if (reminder.paid) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dueDate = new Date(reminder.dueDate);
  dueDate.setHours(0, 0, 0, 0);
  
  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays >= 0 && diffDays <= days;
};

// Format reminder message
export const formatReminderMessage = (reminder: BillReminder): string => {
  const dueDate = new Date(reminder.dueDate);
  const formattedDate = dueDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
  
  return `Reminder: "${reminder.name}" of ₹${reminder.amount.toLocaleString('en-IN')} is due on ${formattedDate}`;
};

// Check if we should notify about this reminder (prevent duplicate notifications)
export const shouldNotifyAboutReminder = (reminder: BillReminder, lastNotified: Record<string, number>): boolean => {
  const now = Date.now();
  const lastNotificationTime = lastNotified[reminder.id] || 0;
  
  // Only notify if we haven't notified in the last 24 hours
  return (now - lastNotificationTime) > 24 * 60 * 60 * 1000;
};

// Check if it's time to send a notification for a due reminder
export const isTimeToSendNotification = (reminder: BillReminder, lastNotified: Record<string, number>): boolean => {
  // For now, we'll send notifications once per day for due reminders
  return isReminderDue(reminder) && shouldNotifyAboutReminder(reminder, lastNotified);
};