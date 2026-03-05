import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext.jsx";

const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:8000";

const WordCountContext = createContext();

export const useWordCount = () => {
  const context = useContext(WordCountContext);
  if (!context) {
    throw new Error("useWordCount must be used within a WordCountProvider");
  }
  return context;
};

export const WordCountProvider = ({ children }) => {
  const { currentUser, authLoading } = useAuth();
  const [dailyGoal, setDailyGoal] = useState(500);
  const [wordsToday, setWordsToday] = useState(0);
  const [streak, setStreak] = useState(0);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastActivityDate, setLastActivityDate] = useState(null);

  // Calculate reading time (average 200 words per minute)
  const calculateReadingTime = (wordCount) => {
    return Math.ceil(wordCount / 200);
  };

  // Calculate writing speed (words per minute)
  const calculateWritingSpeed = (wordCount, timeSpentMinutes) => {
    return timeSpentMinutes > 0 ? Math.round(wordCount / timeSpentMinutes) : 0;
  };

  // Check if it's a new day
  const isNewDay = () => {
    const today = new Date().setHours(0, 0, 0, 0);
    return lastActivityDate !== today;
  };

  // Update word count
  const updateWordCount = async (newWordCount) => {
    if (!currentUser) {
      console.warn("Cannot update word count: User not authenticated");
      return;
    }

    const wasGoalAchieved = wordsToday >= dailyGoal;
    const isGoalAchieved = newWordCount >= dailyGoal;
    const isFirstTimeWriting = wordsToday === 0 && newWordCount > 0;

    setWordsToday(newWordCount);

    // Enhanced streak logic
    let newStreak = streak;
    
    if (isFirstTimeWriting) {
      // First time writing today - start or continue streak
      if (streak === 0) {
        // First time ever writing - start streak at 1
        newStreak = 1;
        console.log("🔥 First time writing - starting streak at 1");
      } else {
        // Continue existing streak
        newStreak = streak;
        console.log("🔥 Continuing existing streak:", streak);
      }
    } else if (isNewDay()) {
      // New day - check if we should increment streak
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayEntry = weeklyStats.find(entry => 
        new Date(entry.date).setHours(0, 0, 0, 0) === yesterday.setHours(0, 0, 0, 0)
      );
      
      if (yesterdayEntry && yesterdayEntry.words > 0) {
        // User wrote yesterday - increment streak
        newStreak = streak + 1;
        console.log(`🔥 New day, wrote yesterday - incrementing streak: ${streak} -> ${newStreak}`);
      } else if (yesterdayEntry && yesterdayEntry.words === 0) {
        // User didn't write yesterday - reset streak to 1 if writing today
        if (newWordCount > 0) {
          newStreak = 1;
          console.log("🔥 New day, didn't write yesterday - resetting streak to 1");
        } else {
          newStreak = 0;
          console.log("🔥 New day, no writing today - resetting streak to 0");
        }
      } else {
        // No yesterday entry - this might be the first day or a gap
        if (newWordCount > 0) {
          newStreak = 1;
          console.log("🔥 New day, no yesterday entry - starting streak at 1");
        } else {
          newStreak = 0;
          console.log("🔥 New day, no writing - streak remains 0");
        }
      }
    } else {
      // Same day - maintain current streak
      newStreak = streak;
      console.log("🔥 Same day - maintaining streak:", streak);
    }

    setStreak(newStreak);

    try {
      setIsLoading(true);
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.warn("No access token found for word count update");
        return;
      }

      const response = await axios.put(
        `${API_BASE_URL}/api/v1/users/daily-goal`,
        {
          dailyWordGoal: dailyGoal,
          wordsToday: newWordCount,
          writingStreak: newStreak
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true
        }
      );

      if (response.data.success) {
        // Update stats from response
        const userData = response.data.data;
        setWeeklyStats(userData.wordCountHistory?.slice(-7) || []);
        setMonthlyStats(userData.wordCountHistory?.slice(-30) || []);
        
        // Update streak from server response if different
        if (userData.writingStreak !== undefined && userData.writingStreak !== newStreak) {
          setStreak(userData.writingStreak);
          console.log(`🔥 Streak updated from server: ${newStreak} -> ${userData.writingStreak}`);
        }
      }
    } catch (error) {
      console.error('Error updating word count:', error);
      // Revert optimistic updates on error
      setWordsToday(prev => prev);
      setStreak(prev => prev);
    } finally {
      setIsLoading(false);
    }
  };

  // Update daily goal
  const updateDailyGoal = async (newGoal) => {
    if (!currentUser) {
      console.warn("Cannot update daily goal: User not authenticated");
      return;
    }

    try {
      setIsLoading(true);
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.warn("No access token found for daily goal update");
        return;
      }

      const response = await axios.put(
        `${API_BASE_URL}/api/v1/users/daily-goal`,
        {
          dailyWordGoal: newGoal,
          wordsToday
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true
        }
      );

      if (response.data.success) {
        setDailyGoal(newGoal);
      }
    } catch (error) {
      console.error('Error updating daily goal:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get user stats
  const fetchUserStats = async () => {
    if (!currentUser || authLoading) {
      console.log("Skipping user stats fetch: User not authenticated or auth loading");
      return;
    }

    try {
      setIsLoading(true);
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.warn("No access token found for user stats fetch");
        return;
      }

      console.log("🔍 Fetching user stats...");
      const response = await axios.get(
        `${API_BASE_URL}/api/v1/users/current-user`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        const user = response.data.data;
        setDailyGoal(user.dailyWordGoal || 500);
        setWordsToday(user.wordsToday || 0);
        
        // Calculate and set proper streak
        const calculatedStreak = calculateCurrentStreak(user.wordCountHistory || []);
        setStreak(calculatedStreak);
        console.log(`🔥 Initial streak calculated: ${calculatedStreak}`);
        
        setWeeklyStats(user.wordCountHistory?.slice(-7) || []);
        setMonthlyStats(user.wordCountHistory?.slice(-30) || []);
        
        // Set last activity date
        const today = new Date().setHours(0, 0, 0, 0);
        setLastActivityDate(today);
        console.log("✅ User stats fetched successfully");
      }
    } catch (error) {
      console.error('Error fetching user stats:', error?.response?.data || error.message);
      if (error?.response?.status === 401) {
        console.log("🔒 Unauthorized - user may need to re-authenticate");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate current streak based on word count history
  const calculateCurrentStreak = (wordCountHistory) => {
    if (!wordCountHistory || wordCountHistory.length === 0) {
      return 0;
    }

    let currentStreak = 0;
    const today = new Date().setHours(0, 0, 0, 0);
    
    // Sort history by date (newest first)
    const sortedHistory = wordCountHistory
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    // Check if user wrote today
    const todayEntry = sortedHistory.find(entry => 
      new Date(entry.date).setHours(0, 0, 0, 0) === today
    );

    if (todayEntry && todayEntry.words > 0) {
      currentStreak = 1; // Start with today
      
      // Count consecutive days backwards
      for (let i = 1; i < sortedHistory.length; i++) {
        const entry = sortedHistory[i];
        const entryDate = new Date(entry.date);
        const expectedDate = new Date(today);
        expectedDate.setDate(expectedDate.getDate() - i);
        expectedDate.setHours(0, 0, 0, 0);
        
        if (entryDate.getTime() === expectedDate.getTime() && entry.words > 0) {
          currentStreak++;
        } else {
          break; // Break the streak
        }
      }
    } else {
      // User didn't write today, check if they wrote yesterday
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      const yesterdayEntry = sortedHistory.find(entry => 
        new Date(entry.date).setHours(0, 0, 0, 0) === yesterday.getTime()
      );

      if (yesterdayEntry && yesterdayEntry.words > 0) {
        currentStreak = 1; // Yesterday counts as day 1
        
        // Count consecutive days backwards from yesterday
        for (let i = 1; i < sortedHistory.length; i++) {
          const entry = sortedHistory[i];
          const entryDate = new Date(entry.date);
          const expectedDate = new Date(yesterday);
          expectedDate.setDate(expectedDate.getDate() - i);
          expectedDate.setHours(0, 0, 0, 0);
          
          if (entryDate.getTime() === expectedDate.getTime() && entry.words > 0) {
            currentStreak++;
          } else {
            break; // Break the streak
          }
        }
      }
    }

    return currentStreak;
  };

  // Calculate progress percentage
  const getProgressPercentage = () => {
    if (dailyGoal === 0) return 0;
    return Math.min((wordsToday / dailyGoal) * 100, 100);
  };

  // Check if daily goal is achieved
  const isGoalAchieved = () => {
    return wordsToday >= dailyGoal;
  };

  // Get goal status
  const getGoalStatus = () => {
    if (isGoalAchieved()) {
      return 'achieved';
    } else if (wordsToday > dailyGoal * 0.5) {
      return 'on-track';
    } else {
      return 'behind';
    }
  };

  // Get motivational message
  const getMotivationalMessage = () => {
    const remaining = dailyGoal - wordsToday;
    const percentage = getProgressPercentage();

    if (isGoalAchieved()) {
      const messages = [
        "🎉 Amazing! You've crushed your daily goal!",
        "🌟 Outstanding! You're on fire today!",
        "🏆 Champion! You've exceeded expectations!",
        "✨ Phenomenal work! You're unstoppable!"
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    } else if (percentage >= 75) {
      const messages = [
        `🔥 So close! Just ${remaining} more words to victory!`,
        `⚡ Almost there! ${remaining} words away from greatness!`,
        `🎯 You're in the final stretch! ${remaining} words to go!`
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    } else if (percentage >= 50) {
      const messages = [
        "🚀 Great progress! You're halfway to your goal!",
        "💪 Excellent work! You've conquered half the challenge!",
        "⭐ Impressive! You're making great strides!"
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    } else if (percentage >= 25) {
      const messages = [
        "💫 Keep going! You've got this!",
        "🌟 You're building momentum! Keep writing!",
        "✨ Every word brings you closer to your goal!"
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    } else {
      const messages = [
        "🚀 Let's start writing! Every word counts!",
        "💡 Ready to create something amazing?",
        "✨ Your story is waiting to be written!",
        "🌟 Time to unleash your creativity!"
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    }
  };

  // Sync streak with server to ensure consistency
  const syncStreakWithServer = async () => {
    if (!currentUser || !weeklyStats.length) return;

    try {
      const calculatedStreak = calculateCurrentStreak(weeklyStats);
      if (calculatedStreak !== streak) {
        console.log(`🔥 Syncing streak with server: ${streak} -> ${calculatedStreak}`);
        
        const token = localStorage.getItem("accessToken");
        if (!token) return;

        await axios.put(
          `${API_BASE_URL}/api/v1/users/daily-goal`,
          {
            dailyWordGoal: dailyGoal,
            wordsToday: wordsToday,
            writingStreak: calculatedStreak
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true
          }
        );

        setStreak(calculatedStreak);
      }
    } catch (error) {
      console.error('Error syncing streak with server:', error);
    }
  };

  // Only fetch user stats when user is authenticated and auth is not loading
  useEffect(() => {
    if (currentUser && !authLoading) {
    fetchUserStats();
    }
  }, [currentUser, authLoading]);

  // Sync streak when weekly stats change
  useEffect(() => {
    if (weeklyStats.length > 0 && currentUser) {
      syncStreakWithServer();
    }
  }, [weeklyStats, currentUser]);

  const value = {
    dailyGoal,
    wordsToday,
    streak,
    weeklyStats,
    monthlyStats,
    isLoading,
    updateWordCount,
    updateDailyGoal,
    calculateReadingTime,
    calculateWritingSpeed,
    getProgressPercentage,
    isGoalAchieved,
    getGoalStatus,
    getMotivationalMessage,
    fetchUserStats
  };

  return (
    <WordCountContext.Provider value={value}>
      {children}
    </WordCountContext.Provider>
  );
}; 