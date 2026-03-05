import React from 'react';

// Professional Skeleton Components that match your UI design

// Base skeleton animation - using optimized CSS class
const skeletonAnimation = "skeleton-shimmer";

// DocumentEdit Skeleton
export const DocumentEditSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter flex flex-col skeleton-container">
      {/* Header Skeleton */}
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-6 py-4 bg-black/90 border-b border-gray-800 shadow-xl backdrop-blur-lg">
        <div className="flex items-center gap-4">
          {/* Title Skeleton */}
          <div className={`h-8 w-64 rounded-lg ${skeletonAnimation}`} />
          {/* Focus Mode Button Skeleton */}
          <div className={`h-9 w-32 rounded-full ${skeletonAnimation}`} />
        </div>
        
        {/* Actions Skeleton */}
        <div className="flex items-center gap-3">
          {/* Stats Skeleton */}
          <div className="flex items-center gap-2">
            <div className={`h-8 w-20 rounded-full ${skeletonAnimation}`} />
            <div className={`h-8 w-16 rounded-full ${skeletonAnimation}`} />
          </div>
          
          {/* Shortcuts Button Skeleton */}
          <div className={`h-9 w-24 rounded-full ${skeletonAnimation}`} />
          
          {/* Save Button Skeleton */}
          <div className={`h-9 w-16 rounded-full ${skeletonAnimation}`} />
          
          {/* Export Skeleton */}
          <div className={`h-9 w-32 rounded-lg ${skeletonAnimation}`} />
        </div>
      </header>

      {/* Main Content Skeleton */}
      <div className="flex flex-1 overflow-hidden bg-gray-950 border-l border-r border-gray-800 shadow-xl">
        {/* Left Sidebar Skeleton */}
        <div className="w-80 bg-zinc-900 border-r border-zinc-800 p-4 hidden lg:block">
          <div className="space-y-4">
            {/* Sidebar Header */}
            <div className={`h-6 w-32 rounded ${skeletonAnimation}`} />
            
            {/* Pages List */}
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className={`h-4 w-full rounded ${skeletonAnimation}`} />
                <div className={`h-3 w-3/4 rounded ${skeletonAnimation}`} />
              </div>
            ))}
            
            {/* Add Page Button */}
            <div className={`h-10 w-full rounded-lg ${skeletonAnimation}`} />
          </div>
        </div>

        {/* Main Writing Area Skeleton */}
        <main className="flex-1 flex flex-col p-0 sm:p-8 overflow-y-auto bg-black border-x border-gray-900">
          {/* Page Title Skeleton */}
          <div className={`h-10 w-96 rounded mb-2 ${skeletonAnimation}`} />
          <div className={`h-4 w-80 rounded mb-6 ${skeletonAnimation}`} />

          {/* Toolbar Skeleton */}
          <div className="mb-6 flex gap-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`h-9 w-12 rounded-lg ${skeletonAnimation}`} />
            ))}
          </div>

          {/* Editor Content Skeleton */}
          <section className="flex-1 w-full rounded-3xl overflow-y-auto shadow-2xl border border-gray-800 bg-black p-6 md:p-12">
            <div className="space-y-4">
              {/* Paragraph lines */}
              {[...Array(8)].map((_, i) => (
                <div key={i} className={`h-6 w-full rounded ${skeletonAnimation}`} 
                     style={{ width: `${Math.random() * 40 + 60}%` }} />
              ))}
              
              {/* Some shorter lines */}
              {[...Array(3)].map((_, i) => (
                <div key={i + 8} className={`h-6 rounded ${skeletonAnimation}`} 
                     style={{ width: `${Math.random() * 30 + 40}%` }} />
              ))}
            </div>
          </section>

          {/* Footer Skeleton */}
          <footer className="mt-8 text-center">
            <div className={`h-6 w-64 mx-auto rounded ${skeletonAnimation}`} />
          </footer>
        </main>

        {/* Right Sidebar Skeleton */}
        <div className="w-80 bg-zinc-900 border-l border-zinc-800 p-4 hidden lg:block">
          <div className="space-y-6">
            {/* Stats */}
            <div className="space-y-3">
              <div className={`h-6 w-24 rounded ${skeletonAnimation}`} />
              <div className={`h-8 w-16 rounded ${skeletonAnimation}`} />
              <div className={`h-8 w-20 rounded ${skeletonAnimation}`} />
              <div className={`h-8 w-18 rounded ${skeletonAnimation}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Dashboard Skeleton
export const DashboardSkeleton = () => {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col md:flex-row skeleton-container">
      {/* Mobile Topbar Skeleton */}
      <div className="flex items-center justify-between md:hidden px-4 py-3 border-b border-zinc-800">
        <div className={`h-8 w-8 rounded ${skeletonAnimation}`} />
        <div className={`h-6 w-24 rounded ${skeletonAnimation}`} />
        <div className="w-8" />
      </div>

      {/* Sidebar Skeleton */}
      <div className="hidden md:block w-64 bg-zinc-900 border-r border-zinc-800 p-4">
        <div className="space-y-6">
          {/* User Info */}
          <div className="space-y-3">
            <div className={`h-12 w-12 rounded-full ${skeletonAnimation}`} />
            <div className={`h-4 w-32 rounded ${skeletonAnimation}`} />
            <div className={`h-3 w-24 rounded ${skeletonAnimation}`} />
          </div>

          {/* Navigation Items */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`h-10 w-full rounded-lg ${skeletonAnimation}`} />
          ))}
        </div>
      </div>

      {/* Main Content Skeleton */}
      <main className="flex-1 w-full px-2 sm:px-4 md:px-8 py-4">
        {/* Header Section */}
        <div className="mb-8">
          <div className={`h-8 w-48 rounded mb-4 ${skeletonAnimation}`} />
          <div className={`h-4 w-64 rounded ${skeletonAnimation}`} />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className={`h-4 w-20 rounded mb-3 ${skeletonAnimation}`} />
              <div className={`h-8 w-16 rounded mb-2 ${skeletonAnimation}`} />
              <div className={`h-3 w-24 rounded ${skeletonAnimation}`} />
            </div>
          ))}
        </div>

        {/* Progress Bar Skeleton */}
        <div className="bg-black border border-zinc-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className={`h-10 w-10 rounded-lg ${skeletonAnimation}`} />
            <div>
              <div className={`h-5 w-48 rounded mb-1 ${skeletonAnimation}`} />
              <div className={`h-3 w-32 rounded ${skeletonAnimation}`} />
            </div>
          </div>
          <div className={`h-3 w-full rounded-full ${skeletonAnimation}`} />
        </div>

        {/* Recent Documents */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className={`h-6 w-32 rounded ${skeletonAnimation}`} />
            <div className={`h-8 w-24 rounded-lg ${skeletonAnimation}`} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className={`h-5 w-40 rounded mb-2 ${skeletonAnimation}`} />
                <div className={`h-3 w-32 rounded mb-3 ${skeletonAnimation}`} />
                <div className="flex items-center justify-between">
                  <div className={`h-3 w-16 rounded ${skeletonAnimation}`} />
                  <div className={`h-3 w-12 rounded ${skeletonAnimation}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className={`h-6 w-24 rounded ${skeletonAnimation}`} />
            <div className={`h-8 w-28 rounded-lg ${skeletonAnimation}`} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className={`h-5 w-36 rounded mb-2 ${skeletonAnimation}`} />
                <div className={`h-3 w-full rounded mb-3 ${skeletonAnimation}`} />
                <div className="flex items-center justify-between">
                  <div className={`h-3 w-20 rounded ${skeletonAnimation}`} />
                  <div className={`h-6 w-16 rounded ${skeletonAnimation}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

// Generic Loading Skeleton
export const LoadingSkeleton = ({ type = "default" }) => {
  switch (type) {
    case "documentEdit":
      return <DocumentEditSkeleton />;
    case "dashboard":
      return <DashboardSkeleton />;
    default:
      return (
        <div className="flex items-center justify-center min-h-screen bg-black skeleton-container">
          <div className="text-center">
            <div className={`h-12 w-12 rounded-full ${skeletonAnimation} mx-auto mb-4`} />
            <div className={`h-4 w-32 rounded ${skeletonAnimation} mx-auto`} />
          </div>
        </div>
      );
  }
};

export default LoadingSkeleton; 