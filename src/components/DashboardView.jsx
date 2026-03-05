import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWordCount } from './WordCountContext';

import {
  BookOpenIcon,
  FireIcon,
  CalendarIcon,
  DocumentTextIcon,
  SquaresPlusIcon,
  FolderOpenIcon,
  ChevronRightIcon,
  PlusIcon,
  TrophyIcon,
  StarIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";

import {
  Card,
  SectionHeader,
  MetricCard,
  Button,
  ProgressBar,
  Pill,
  Icon,
  EmptyState
} from './SharedUI.jsx';

import {
  pluralize,
  getDueDateStatus
} from '../utils/helper.js';
import WritingAchievements from './WritingAchievements.jsx';


const DashboardView = React.memo((
  {
    user = {},
    onCreateProject = () => {},
    onCreateDocument = () => {},
    onViewAllDocuments = () => {},
    onViewAllProjects = () => {}
  }
) => {
  const navigate = useNavigate();
  const { 
    dailyGoal, 
    wordsToday, 
    streak, 
    getProgressPercentage, 
    getMotivationalMessage, 
    isGoalAchieved,
    getGoalStatus,
  } = useWordCount();

  // Use WordCountContext data as primary source
  const totalWordsWrittenFormatted = (user.totalWords ?? user.totalWordsWritten ?? 0).toLocaleString();
  const writingStreakFormatted = pluralize(streak, "day");

  const goalStatus = getGoalStatus();
  const progressPercentage = getProgressPercentage();
  const isGoalCompleted = isGoalAchieved();
  const wordsExceeded = Math.max(0, wordsToday - dailyGoal);

  // Get progress message based on completion status
  const getProgressMessage = () => {
    if (isGoalCompleted) {
      if (wordsExceeded > 0) {
        return `🎉 Goal achieved! +${wordsExceeded.toLocaleString()} extra words!`;
      }
      return "🎉 Goal achieved!";
    } else if (goalStatus === 'on-track') {
      return "On track!";
    } else {
      return "Let's write!";
    }
  };

  // Get progress color based on completion
  const getProgressColor = () => {
    if (isGoalCompleted) {
      return "text-emerald-400";
    } else if (goalStatus === 'on-track') {
      return "text-amber-400";
    } else {
      return "text-indigo-400";
    }
  };

  const recentDocuments = React.useMemo(() => {
    const docs = Array.isArray(user.documents) ? user.documents : [];
    return docs.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3);
  }, [user.documents]);

  const recentProjects = React.useMemo(() => {
    const projects = Array.isArray(user.projects) ? user.projects : [];
    return projects.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3);
  }, [user.projects]);

  return (
<div className="flex-1 px-6 md:px-10 py-8 bg-gradient-to-b from-black to-zinc-950 font-inter">

      {/* Welcome Header */}
      <SectionHeader
        title={`Welcome back, ${user?.fullName?.split(' ')[0] || 'Writer'}!`}
        description="Here's a snapshot of your writing journey."
      />

      {/* Goal Completion Celebration */}
      {isGoalCompleted && (
  <div className="mb-8 p-5 bg-emerald-900/20 border border-emerald-800 rounded-2xl">
    <div className="flex items-center gap-4">
      <CheckCircleIcon className="w-6 h-6 text-emerald-400" />
      <div>
        <h3 className="text-lg font-semibold text-emerald-300">
          Daily Goal Achieved
        </h3>
        <p className="text-sm text-emerald-400/80">
          {wordsExceeded > 0
            ? `You exceeded your goal by ${wordsExceeded.toLocaleString()} words.`
            : "You reached your daily writing goal."}
        </p>
      </div>
    </div>
  </div>
)}


      {/* Metrics + Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Words"
          value={totalWordsWrittenFormatted}
          icon={BookOpenIcon}
          color="text-emerald-400"
          description="Across all your work"
        />
        <MetricCard
          title="Writing Streak"
          value={writingStreakFormatted}
          icon={FireIcon}
          color={streak > 0 ? "text-amber-400" : "text-zinc-500"}
          description={
            streak > 0 
              ? streak >= 7 ? "🔥 Amazing streak!" : "Keep it going!"
              : "Start your streak today!"
          }
        />
        <MetricCard
          title="Today's Progress"
          value={`${wordsToday.toLocaleString()}/${dailyGoal.toLocaleString()}`}
          icon={ArrowTrendingUpIcon}
          color={getProgressColor()}
          description={getProgressMessage()}
        />
        <Card className="flex flex-col justify-center items-center p-4 bg-zinc-900 border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-200 mb-3">Quick Actions</h3>
          <div className="flex flex-col space-y-3 w-full">
            <Button onClick={onCreateDocument} icon={DocumentTextIcon} primary={false} className="w-full group">
              New Document
            </Button>
            <Button onClick={onCreateProject} icon={SquaresPlusIcon} primary={true} className="w-full group">
              New Project
            </Button>
          </div>
        </Card>
      </div>

      {/* Simplified Progress Bar */}
      <div className="mb-10">
  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold text-white">
        Daily Writing Progress
      </h3>
      <span className={`text-sm font-medium ${getProgressColor()}`}>
        {progressPercentage.toFixed(0)}%
      </span>
    </div>

    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
      <div
        className={`h-full transition-all duration-700 ${
          isGoalCompleted
            ? "bg-emerald-500"
            : "bg-indigo-500"
        }`}
        style={{ width: `${Math.min(progressPercentage, 100)}%` }}
      />
    </div>

    <div className="mt-3 text-sm text-zinc-400">
      {wordsToday.toLocaleString()} of {dailyGoal.toLocaleString()} words written
    </div>
  </div>
</div>


      {/* Writing Achievements */}
      <div className="mb-8">
        <WritingAchievements 
          user={user}
          wordCount={wordsToday}
          dailyGoal={dailyGoal}
          streak={streak}
        />
      </div>

      {/* Recent Documents */}
      <SectionHeader
        title="Recent Documents"
        description="Quickly access your most recent documents."
        actionButton={
          <Button
            primary={false}
            small
            icon={DocumentTextIcon}
            className="group"
            onClick={onViewAllDocuments}
          >
            View All Documents
          </Button>
        }
      />

      {recentDocuments.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {recentDocuments.map((doc) => (
            <Card
              key={doc._id}
              className="relative group flex flex-col justify-between bg-zinc-900 border-zinc-800 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <div>
                <h4 className="text-lg font-semibold text-zinc-100 mb-2 truncate group-hover:text-indigo-400 transition-colors duration-200">
                  {doc.title || 'Untitled Document'}
                </h4>
                <p className="text-gray-600">
                  {doc.description || doc.notes?.[0]?.text || "No description provided."}
                </p>
                <div className="flex items-center text-zinc-400 text-xs space-x-4 mb-3 mt-2">
                  <span className="flex items-center">
                    <Icon component={BookOpenIcon} className="w-3.5 h-3.5 mr-1 text-zinc-600" />
                    {(doc.wordCount || 0).toLocaleString()} words
                  </span>
                  <span className="flex items-center">
                    <Icon component={FolderOpenIcon} className="w-3.5 h-3.5 mr-1 text-zinc-600" />
                    {doc.project?.name || 'No Project'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/70">
                <Pill
                  text={doc.status || 'Draft'}
                  className={`${
                    doc.status === 'In Progress'
                      ? 'bg-indigo-900/20 text-indigo-300 border-indigo-800/50'
                      : doc.status === 'Planning'
                      ? 'bg-gray-800/30 text-gray-400 border-gray-700/50'
                      : 'bg-emerald-900/20 text-emerald-300 border-emerald-800/50'
                  }`}
                />
                <Button
                  small
                  primary={false}
                  icon={ChevronRightIcon}
                  className="!px-2 !py-1 group"
                  onClick={() => doc._id && navigate(`/documents/${doc._id}/edit`)}
                >
                  Open
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={DocumentTextIcon}
          title="No Documents Yet"
          description="Start writing by creating your first document!"
          actionButton={
            <Button onClick={onCreateDocument} icon={PlusIcon} primary>
              Create New Document
            </Button>
          }
        />
      )}

      {/* Recent Projects */}
      <SectionHeader
        title="Recent Projects"
        description="Jump back into your latest creations."
        actionButton={
          <Button
            primary={false}
            small
            icon={FolderOpenIcon}
            className="group"
            onClick={onViewAllProjects}
          >
            View All Projects
          </Button>
        }
      />
      {recentProjects.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {recentProjects.map((project) => (
            <Card key={project._id} className="relative group flex flex-col justify-between bg-zinc-900 border-zinc-800 shadow-lg hover:shadow-xl transition-all duration-200">
              <div>
                <h4 className="text-lg font-semibold text-zinc-100 mb-2 truncate group-hover:text-indigo-400 transition-colors duration-200">
                  {project.name || "Untitled Project"}
                </h4>
                <p className="text-zinc-500 text-sm mb-3 line-clamp-2">
                  {project.description || "No description provided."}
                </p>
                <div className="flex items-center text-zinc-400 text-xs space-x-4 mb-3">
                  <span className="flex items-center">
                    <Icon component={DocumentTextIcon} className="w-3.5 h-3.5 mr-1 text-zinc-600" />
                    {pluralize(project.totalDocuments || 0, "document")}
                  </span>
                  <span className="flex items-center">
                    <Icon component={BookOpenIcon} className="w-3.5 h-3.5 mr-1 text-zinc-600" />
                    {(project.wordCount || 0).toLocaleString()} words
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/70">
                <Pill
                  text={project.status || "Draft"}
                  className={`${
                    project.status === "In Progress"
                      ? "bg-indigo-900/20 text-indigo-300 border-indigo-800/50"
                      : project.status === "Planning"
                      ? "bg-gray-800/30 text-gray-400 border-gray-700/50"
                      : "bg-emerald-900/20 text-emerald-300 border-emerald-800/50"
                  }`}
                />
                {project.dueDate && (
                  <span className={`flex items-center text-xs font-medium ${getDueDateStatus(project.dueDate)?.color}`}>
                    <Icon component={getDueDateStatus(project.dueDate)?.icon} className="w-3.5 h-3.5 mr-1" />
                    {getDueDateStatus(project.dueDate)?.text}
                  </span>
                )}
                <Button
                  small
                  primary={false}
                  icon={ChevronRightIcon}
                  className="!px-2 !py-1 group"
                  onClick={() => project._id && navigate(`/projects/${project._id}`)}
                >
                  Open
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FolderOpenIcon}
          title="No Projects Yet"
          description="Start your creative journey by creating your first project!"
          actionButton={
            <Button onClick={onCreateProject} icon={PlusIcon} primary>
              Create New Project
            </Button>
          }
        />
      )}
    </div>
  );
});

export default DashboardView;
