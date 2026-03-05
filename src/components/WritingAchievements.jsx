import React from 'react';
import { 
  TrophyIcon, 
  FireIcon, 
  StarIcon, 
  BookOpenIcon,
  ArrowTrendingUpIcon,
  FlagIcon
} from '@heroicons/react/24/outline';

const WritingAchievements = ({ user, wordCount, dailyGoal, streak }) => {
  // Calculate achievements
  const achievements = [];
  
  // Daily goal achievements
  if (wordCount >= dailyGoal) {
    achievements.push({
      type: 'daily-goal',
      title: 'Daily Goal Achieved!',
      description: `You've written ${wordCount.toLocaleString()} words today!`,
      icon: FlagIcon,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-900/30',
      borderColor: 'border-emerald-800/50'
    });
  }
  
  // Streak achievements
  if (streak >= 1) {
    achievements.push({
      type: 'streak-1',
      title: 'First Day!',
      description: 'You started your writing streak!',
      icon: FireIcon,
      color: 'text-amber-400',
      bgColor: 'bg-amber-900/30',
      borderColor: 'border-amber-800/50'
    });
  }
  
  if (streak >= 7) {
    achievements.push({
      type: 'streak-7',
      title: 'Week Warrior!',
      description: '7 days of consistent writing!',
      icon: FireIcon,
      color: 'text-orange-400',
      bgColor: 'bg-orange-900/30',
      borderColor: 'border-orange-800/50'
    });
  }
  
  if (streak >= 14) {
    achievements.push({
      type: 'streak-14',
      title: 'Fortnight Fighter!',
      description: '14 days of dedication!',
      icon: FireIcon,
      color: 'text-red-400',
      bgColor: 'bg-red-900/30',
      borderColor: 'border-red-800/50'
    });
  }
  
  if (streak >= 30) {
    achievements.push({
      type: 'streak-30',
      title: 'Monthly Master!',
      description: '30 days of unstoppable writing!',
      icon: TrophyIcon,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/30',
      borderColor: 'border-yellow-800/50'
    });
  }
  
  // Word count milestones
  const totalWords = user?.totalWords || user?.totalWordsWritten || 0;
  
  if (totalWords >= 1000) {
    achievements.push({
      type: 'words-1k',
      title: '1K Words!',
      description: 'You\'ve written 1,000 words total!',
      icon: BookOpenIcon,
      color: 'text-blue-400',
      bgColor: 'bg-blue-900/30',
      borderColor: 'border-blue-800/50'
    });
  }
  
  if (totalWords >= 10000) {
    achievements.push({
      type: 'words-10k',
      title: '10K Words!',
      description: 'You\'ve written 10,000 words total!',
      icon: StarIcon,
      color: 'text-purple-400',
      bgColor: 'bg-purple-900/30',
      borderColor: 'border-purple-800/50'
    });
  }
  
  if (totalWords >= 50000) {
    achievements.push({
      type: 'words-50k',
      title: '50K Words!',
      description: 'You\'ve written 50,000 words total!',
      icon: TrophyIcon,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/30',
      borderColor: 'border-yellow-800/50'
    });
  }
  
  // Progress achievements
  const progressPercentage = dailyGoal > 0 ? (wordCount / dailyGoal) * 100 : 0;
  
  if (progressPercentage >= 50 && progressPercentage < 100) {
    achievements.push({
      type: 'progress-50',
      title: 'Halfway There!',
      description: 'You\'re 50% to your daily goal!',
      icon: ArrowTrendingUpIcon,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-900/30',
      borderColor: 'border-indigo-800/50'
    });
  }
  
  if (progressPercentage >= 75 && progressPercentage < 100) {
    achievements.push({
      type: 'progress-75',
      title: 'Almost There!',
      description: 'You\'re 75% to your daily goal!',
      icon: ArrowTrendingUpIcon,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-900/30',
      borderColor: 'border-cyan-800/50'
    });
  }

  if (achievements.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-zinc-200 flex items-center gap-2">
        <TrophyIcon className="w-5 h-5 text-yellow-400" />
        Recent Achievements
      </h3>
      <div className="space-y-2">
        {achievements.slice(-3).map((achievement, index) => {
          const IconComponent = achievement.icon;
          return (
            <div
              key={`${achievement.type}-${index}`}
              className={`p-3 rounded-lg border ${achievement.bgColor} ${achievement.borderColor} shadow-lg`}
            >
              <div className="flex items-center gap-3">
                <IconComponent className={`w-5 h-5 ${achievement.color}`} />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-zinc-200">
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WritingAchievements; 