import React, { useMemo } from "react";
import { useWordCount } from "./WordCountContext";
import { useAuth } from "./AuthContext";
import {
  TrophyIcon,
  FireIcon,
  StarIcon,
  BookOpenIcon,
  FlagIcon,
  SparklesIcon,
  BoltIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { SectionHeader, Card } from "./SharedUI";

const AchievementsView = React.memo(() => {
  const { currentUser } = useAuth();
  const {
    dailyGoal = 500,
    wordsToday = 0,
    streak = 0,
    weeklyStats = [],
  } = useWordCount() || {};

  /* =========================
     SAFE CALCULATIONS
  ========================== */

  const totalWords = useMemo(
    () => weeklyStats.reduce((sum, d) => sum + (d?.words || 0), 0),
    [weeklyStats]
  );

  const goalAchievementRate = useMemo(() => {
    if (!weeklyStats.length) return 0;
    const achieved = weeklyStats.filter((d) => d?.goalAchieved).length;
    return Math.round((achieved / weeklyStats.length) * 100);
  }, [weeklyStats]);

  /* =========================
     ACHIEVEMENTS
  ========================== */

  const achievements = [
  // STREAK
  {
    id: "first-day",
    name: "First Steps",
    description: "Complete your first day of writing",
    icon: StarIcon,
    unlocked: streak >= 1,
    progress: Math.min(streak, 1),
    max: 1,
    rarity: "common",
  },
  {
    id: "week-warrior",
    name: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: FireIcon,
    unlocked: streak >= 7,
    progress: Math.min(streak, 7),
    max: 7,
    rarity: "rare",
  },
  {
    id: "month-master",
    name: "Month Master",
    description: "Maintain a 30-day streak",
    icon: FireIcon,
    unlocked: streak >= 30,
    progress: Math.min(streak, 30),
    max: 30,
    rarity: "epic",
  },

  // WORD COUNT
  {
    id: "100-words",
    name: "100 Words",
    description: "Write 100 total words",
    icon: BookOpenIcon,
    unlocked: totalWords >= 100,
    progress: Math.min(totalWords, 100),
    max: 100,
    rarity: "common",
  },
  {
    id: "1k-words",
    name: "1,000 Words",
    description: "Write 1,000 total words",
    icon: BookOpenIcon,
    unlocked: totalWords >= 1000,
    progress: Math.min(totalWords, 1000),
    max: 1000,
    rarity: "rare",
  },
  {
    id: "10k-words",
    name: "10,000 Words",
    description: "Write 10,000 total words",
    icon: SparklesIcon,
    unlocked: totalWords >= 10000,
    progress: Math.min(totalWords, 10000),
    max: 10000,
    rarity: "epic",
  },

  // DAILY GOALS
  {
    id: "goal-getter",
    name: "Goal Getter",
    description: "Reach your daily goal once",
    icon: FlagIcon,
    unlocked: wordsToday >= dailyGoal,
    progress: Math.min(wordsToday, dailyGoal),
    max: dailyGoal,
    rarity: "rare",
  },
  {
  id: "demo-master",
  name: "Demo Master",
  description: "This achievement is unlocked for showcase purposes.",
  icon: TrophyIcon,
  unlocked: true, // <-- always unlocked
  progress: 1,
  max: 1,
  rarity: "legendary",
},

  {
    id: "overachiever",
    name: "Overachiever",
    description: "Exceed your daily goal by 200 words",
    icon: BoltIcon,
    unlocked: wordsToday >= dailyGoal + 200,
    progress: Math.min(wordsToday, dailyGoal + 200),
    max: dailyGoal + 200,
    rarity: "epic",
  },

  // SPECIAL
  {
    id: "speed-writer",
    name: "Speed Writer",
    description: "Write 500 words in one day",
    icon: BoltIcon,
    unlocked: wordsToday >= 500,
    progress: Math.min(wordsToday, 500),
    max: 500,
    rarity: "rare",
  },
  
];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const getRarityGlow = (rarity) => {
    switch (rarity) {
      case "common":
        return "shadow-gray-500/20 border-gray-600";
      case "rare":
        return "shadow-blue-500/30 border-blue-600";
      case "epic":
        return "shadow-purple-500/40 border-purple-600";
      case "legendary":
        return "shadow-yellow-400/50 border-yellow-500";

      default:
        return "border-zinc-800";
    }
  };

  return (
    <div className="flex-1 p-8 bg-black text-white">

      {/* HERO HEADER */}
      <div className="mb-10 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-pink-600/10 blur-3xl opacity-40"></div>

        <div className="relative z-10">
          <SectionHeader
            title="Your Achievements"
            description="Unlock milestones and build your writing legacy."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

            <Card className="bg-zinc-900 border-zinc-800 shadow-xl">
              <div className="flex items-center gap-4">
                <TrophyIcon className="w-10 h-10 text-yellow-400" />
                <div>
                  <p className="text-zinc-400 text-sm">Unlocked</p>
                  <p className="text-3xl font-bold">
                    {unlockedCount}/{achievements.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-zinc-900 border-zinc-800 shadow-xl">
              <div className="flex items-center gap-4">
                <FireIcon className="w-10 h-10 text-red-400" />
                <div>
                  <p className="text-zinc-400 text-sm">Current Streak</p>
                  <p className="text-3xl font-bold">{streak} days</p>
                </div>
              </div>
            </Card>

            <Card className="bg-zinc-900 border-zinc-800 shadow-xl">
              <div className="flex items-center gap-4">
                <BookOpenIcon className="w-10 h-10 text-blue-400" />
                <div>
                  <p className="text-zinc-400 text-sm">Goal Success Rate</p>
                  <p className="text-3xl font-bold">
                    {goalAchievementRate}%
                  </p>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((a) => {
          const IconComponent = a.icon;
          const progressPercent = (a.progress / a.max) * 100;

          return (
            <Card
              key={a.id}
              className={`relative p-6 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
                a.unlocked
                  ? `bg-zinc-900 ${getRarityGlow(a.rarity)}`
                  : "bg-zinc-900/60 border-zinc-800 backdrop-blur-sm"

              }`}
            >
              {a.unlocked && (
                <CheckCircleIcon className="absolute top-4 right-4 w-5 h-5 text-green-400" />
              )}

              <div className="flex flex-col items-center text-center">

                {/* Icon */}
                <div
                  className={`p-4 rounded-full mb-4 ${
                    a.unlocked
                      ? "bg-gradient-to-br from-indigo-500 to-purple-600"
                      : "bg-zinc-800"
                  }`}
                >
                  <IconComponent
                    className={`w-8 h-8 ${
                        a.unlocked
                          ? "text-white"
                          : "text-zinc-400"
                      }`}

                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-2">
                  {a.name}
                </h3>

                <p className="text-sm text-zinc-400 mb-4">
                  {a.description}
                </p>

                {/* Progress Ring */}
                <div className="relative w-20 h-20 mb-2">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      stroke="#27272a"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      stroke="white"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={2 * Math.PI * 34}
                      strokeDashoffset={
                        2 * Math.PI * 34 *
                        (1 - progressPercent / 100)
                      }
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                    {Math.round(progressPercent)}%
                  </div>
                </div>

              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
});

export default AchievementsView;
