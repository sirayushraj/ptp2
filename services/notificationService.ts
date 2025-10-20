// Request permission for browser notifications
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications.');
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }
  
  return false;
};

// Show a browser notification
export const showBrowserNotification = (title: string, options?: NotificationOptions): void => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }
  
  try {
    new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      ...options
    });
  } catch (error) {
    console.error('Error showing browser notification:', error);
  }
};

// Show a notification using the app's notification system
export const showAppNotification = (addNotification: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info'): void => {
  addNotification(message, type);
};

// Check if browser notifications are supported and enabled
export const areBrowserNotificationsEnabled = (): boolean => {
  return 'Notification' in window && Notification.permission === 'granted';
};