import React from 'react';
import { useWordCount } from '../WordCountContext';
import { 
  DocumentTextIcon, 
  ClockIcon, 
  FireIcon,
  ChartBarIcon,
  FlagIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const SidebarRight = ({ wordCount, charCount, readingTime }) => {
  const { dailyGoal, wordsToday, streak, getProgressPercentage, getMotivationalMessage } = useWordCount();
  
  const progressPercentage = getProgressPercentage();
  
  return (
    <aside
    className={`
      w-80 bg-black/95 border-l border-gray-900 p-6
      overflow-y-auto hidden lg:block flex-shrink-0
      shadow-[-8px_0_32px_0_rgba(0,0,0,0.80)] backdrop-blur-lg
      transition-all duration-300
      font-sans
    `}
    style={{
      fontFamily: '"Satoshi", "Cal Sans", "Inter", sans-serif',
    }}
  >
    <h2 className="text-[11px] text-gray-500 uppercase tracking-widest mb-6 font-bold select-none">
      Analytics & Goals
    </h2>
    <div className="space-y-6">
      {/* Word/Character Count Display */}
      <div className="p-5 bg-black/80 rounded-2xl border border-gray-800 shadow-inner">
        <h3 className="text-gray-300 font-bold mb-3 tracking-tight">Current Metrics</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <DocumentTextIcon className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest">Words</p>
                <span className="text-2xl font-extrabold text-white drop-shadow">{wordCount.toLocaleString()}</span>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest">Characters</p>
              <span className="text-2xl font-extrabold text-white drop-shadow">{charCount.toLocaleString()}</span>
            </div>
          </div>
          {readingTime && (
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest">Reading Time</p>
                <span className="text-lg font-semibold text-white">{readingTime} minutes</span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Writing Goals */}
      <div className="p-5 bg-black/80 rounded-2xl border border-gray-800 shadow-inner">
        <h3 className="text-gray-300 font-bold mb-3 tracking-tight flex items-center gap-2">
          <FlagIcon className="w-5 h-5 text-orange-400" />
          Writing Goals
        </h3>
        <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Daily Goal</p>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-base font-semibold text-white">{dailyGoal.toLocaleString()}</span>
          <span className="text-gray-500 text-xs">words</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-3 relative overflow-hidden shadow">
          <div
            className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-gray-400 text-xs">Streak</span>
          <span className="text-base text-white font-semibold flex items-center gap-1">
            {streak} <FireIcon className="w-5 h-5 text-orange-500" />
          </span>
        </div>

      </div>
      {/* Session Stats */}
      <div className="p-5 bg-black/80 rounded-2xl border border-gray-800 shadow-inner">
        <h3 className="text-gray-300 font-bold mb-3 tracking-tight flex items-center gap-2">
          <ChartBarIcon className="w-5 h-5 text-purple-400" />
          Session Stats
        </h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs uppercase tracking-widest">Today's Words</span>
            <span className="text-white font-medium">{wordsToday.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs uppercase tracking-widest">Progress</span>
            <span className="text-white font-medium">{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs uppercase tracking-widest">Remaining</span>
            <span className="text-white font-medium">{Math.max(0, dailyGoal - wordsToday).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Writing Tips */}
      <div className="p-5 bg-black/80 rounded-2xl border border-gray-800 shadow-inner">
        <h3 className="text-gray-300 font-bold mb-3 tracking-tight flex items-center gap-2">
          <StarIcon className="w-5 h-5 text-yellow-400" />
          Writing Tips
        </h3>
        <div className="space-y-3">
          <div className="text-xs text-gray-400 leading-relaxed">
            <p className="mb-2"> <strong>Break it down:</strong> Write in 25-minute focused sessions</p>
            <p className="mb-2"> <strong>Set micro-goals:</strong> Aim for 100 words at a time</p>
            <p className="mb-2"> <strong>Free write first:</strong> Don't edit while creating</p>
            <p className="mb-2"> <strong>Keep the streak:</strong> Write something every day</p>
          </div>
        </div>
      </div>
    </div>
  </aside>
  );
};

export default SidebarRight;
