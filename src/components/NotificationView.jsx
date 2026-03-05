import React, { useState, useEffect } from 'react';
import { useWordCount } from './WordCountContext';
import { useAuth } from './AuthContext';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

import { 
  BellIcon, 
  TrophyIcon, 
  FireIcon, 
  FlagIcon,
  InformationCircleIcon,
  ClockIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

import { SectionHeader, Card, Button } from './SharedUI';

const NotificationsView = React.memo(() => {
  const { currentUser } = useAuth();
  const { dailyGoal, wordsToday, streak, isGoalAchieved } = useWordCount();

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showRead, setShowRead] = useState(true);

  useEffect(() => {
    const now = new Date();

    const demoNotifications = [
      {
        id: '1',
        type: 'achievement',
        title: '🔥 7 Day Streak!',
        message: 'You’ve maintained your writing streak for 7 days. Incredible discipline!',
        icon: FireIcon,
        timestamp: new Date(now.getTime() - 1000 * 60 * 60),
        read: false,
        priority: 'high'
      },
      {
        id: '2',
        type: 'goal',
        title: '🎯 Daily Goal Achieved',
        message: `You wrote ${wordsToday} words today and hit your goal of ${dailyGoal}.`,
        icon: FlagIcon,
        timestamp: new Date(now.getTime() - 1000 * 60 * 10),
        read: false,
        priority: 'medium'
      },
      {
        id: '3',
        type: 'system',
        title: 'Welcome to OpenWrite',
        message: 'Your workspace is ready. Start building your next masterpiece.',
        icon: InformationCircleIcon,
        timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24),
        read: true,
        priority: 'low'
      }
    ];

    setNotifications(demoNotifications);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(n => {
    const matchesFilter = filter === 'all' || n.type === filter;
    const matchesRead = showRead || !n.read;
    return matchesFilter && matchesRead;
  });

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const getTimeAgo = (timestamp) => {
    const diff = new Date() - timestamp;
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <div className="flex-1 p-8 bg-black text-white font-inter">

      {/* Header */}
      <SectionHeader 
        title="Notifications"
        description="Your writing activity and system updates."
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border-indigo-800/40">
          <div className="flex items-center gap-3">
            <BellIcon className="w-6 h-6 text-indigo-400" />
            <div>
              <p className="text-sm text-zinc-400">Total</p>
              <p className="text-2xl font-bold">{notifications.length}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-900/30 to-indigo-900/20 border-blue-800/40">
          <div className="flex items-center gap-3">
            <FireIcon className="w-6 h-6 text-blue-400" />
            <div>
              <p className="text-sm text-zinc-400">Unread</p>
              <p className="text-2xl font-bold">{unreadCount}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-900/30 to-green-900/20 border-emerald-800/40">
          <div className="flex items-center gap-3">
            <FlagIcon className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="text-sm text-zinc-400">Streak</p>
              <p className="text-2xl font-bold">{streak} days</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {['all','achievement','goal','system'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              filter === type
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-4">
        {filteredNotifications.map(n => {
          const Icon = n.icon;
          return (
            <Card
              key={n.id}
              className={`relative p-6 transition-all duration-300 ${
                n.read
                  ? 'bg-zinc-900 border-zinc-800 opacity-70'
                  : 'bg-gradient-to-br from-indigo-900/20 to-black border-indigo-800/40 shadow-xl hover:scale-[1.02]'
              }`}
            >
              {!n.read && (
                <div className="absolute top-4 right-4 w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
              )}

              <div className="flex gap-4">
                <div className="p-3 bg-indigo-900/30 rounded-lg">
                  <Icon className="w-6 h-6 text-indigo-400" />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className={`text-lg font-semibold ${n.read ? 'text-zinc-400' : 'text-white'}`}>
                      {n.title}
                    </h3>
                    <span className="text-xs text-zinc-500">
                      {getTimeAgo(n.timestamp)}
                    </span>
                  </div>

                  <p className={`text-sm ${n.read ? 'text-zinc-500' : 'text-zinc-300'}`}>
                    {n.message}
                  </p>

                  {!n.read && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {filteredNotifications.length === 0 && (
          <div className="text-center py-16">
            <BellIcon className="w-14 h-14 text-zinc-700 mx-auto mb-4" />
            <h3 className="text-xl text-zinc-400 font-semibold">
              No notifications
            </h3>
            <p className="text-zinc-500 mt-2">
              Your writing activity will appear here.
            </p>
          </div>
        )}
      </div>

    </div>
  );
});

export default NotificationsView;
