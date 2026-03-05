import React, { createContext, useContext, useState, useCallback } from 'react';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback(({ type = 'info', title, message, duration = 5000, action }) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      type,
      title,
      message,
      action,
      timestamp: Date.now()
    };

    setNotifications(prev => [...prev, newNotification]);

    // Auto dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Convenience methods
  const success = useCallback((title, message, options = {}) => {
    return addNotification({ type: 'success', title, message, ...options });
  }, [addNotification]);

  const error = useCallback((title, message, options = {}) => {
    return addNotification({ type: 'error', title, message, duration: 7000, ...options });
  }, [addNotification]);

  const warning = useCallback((title, message, options = {}) => {
    return addNotification({ type: 'warning', title, message, ...options });
  }, [addNotification]);

  const info = useCallback((title, message, options = {}) => {
    return addNotification({ type: 'info', title, message, ...options });
  }, [addNotification]);

  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
    success,
    error,
    warning,
    info
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer = () => {
  const { notifications, removeNotification } = useNotifications();

  const getStyles = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: 'text-emerald-400',
          glow: 'shadow-emerald-900/40',
          border: 'border-emerald-700/40'
        };
      case 'error':
        return {
          icon: 'text-red-400',
          glow: 'shadow-red-900/40',
          border: 'border-red-700/40'
        };
      case 'warning':
        return {
          icon: 'text-amber-400',
          glow: 'shadow-amber-900/40',
          border: 'border-amber-700/40'
        };
      default:
        return {
          icon: 'text-indigo-400',
          glow: 'shadow-indigo-900/40',
          border: 'border-indigo-700/40'
        };
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="w-6 h-6" />;
      case 'error':
        return <ExclamationTriangleIcon className="w-6 h-6" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-6 h-6" />;
      default:
        return <InformationCircleIcon className="w-6 h-6" />;
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50 space-y-4 w-96 max-w-full">
      {notifications.map((notification) => {
        const styles = getStyles(notification.type);

        return (
          <div
            key={notification.id}
            className={`
              relative overflow-hidden
              bg-black/80 backdrop-blur-xl
              border ${styles.border}
              rounded-2xl
              shadow-2xl ${styles.glow}
              transition-all duration-300
              animate-toast-in
            `}
          >
            {/* Animated Progress Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 animate-progress" />

            <div className="p-5 flex gap-4">
              <div className={`${styles.icon}`}>
                {getIcon(notification.type)}
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white">
                  {notification.title}
                </h4>

                {notification.message && (
                  <p className="mt-1 text-sm text-zinc-400 leading-relaxed">
                    {notification.message}
                  </p>
                )}

                {notification.action && (
                  <div className="mt-3">
                    {notification.action}
                  </div>
                )}
              </div>

              <button
                onClick={() => removeNotification(notification.id)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        );
      })}

      <style>{`
        @keyframes toast-in {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }

        .animate-toast-in {
          animation: toast-in 0.25s ease-out;
        }

        .animate-progress {
          animation: progress 5s linear forwards;
        }
      `}</style>
    </div>
  );
};
