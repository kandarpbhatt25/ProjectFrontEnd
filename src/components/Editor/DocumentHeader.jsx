import React, { useState, useEffect } from 'react';
import { exportDocumentAsPDF } from '../../utils/exportDocument.js';
import { 
  DocumentTextIcon, 
  ClockIcon, 
  ArrowDownTrayIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const FocusIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    className={`mr-2 transition-colors ${active ? "text-indigo-400" : "text-zinc-400 group-hover:text-white"}`}>
    <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

function DocumentHeader({
  title,
  wordCount,
  readingTime,
  isSaving,
  isFocusMode,
  setIsFocusMode,
  saveDocument,
  pages,
}) {
  const [showSavedNotice, setShowSavedNotice] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!isFocusMode) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFocusMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFocusMode, setIsFocusMode]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportDocumentAsPDF(title, pages);
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSaveClick = async () => {
    await saveDocument();
    setShowSavedNotice(true);
    setTimeout(() => setShowSavedNotice(false), 3000);
  };

  return (
    <header className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between px-8 py-4 bg-gradient-to-b from-black to-zinc-950 border-b border-zinc-800 backdrop-blur-xl">

      {/* Floating Saved Toast */}
      {showSavedNotice && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-emerald-900/90 border border-emerald-700 text-emerald-200 px-6 py-2 rounded-full shadow-xl flex items-center gap-2 animate-fade-in">
          <SparklesIcon className="w-4 h-4 text-emerald-400" />
          Saved successfully
        </div>
      )}

      {/* LEFT SIDE */}
      <div className="flex items-center gap-5">
        <h1 className="text-2xl font-bold text-white tracking-tight truncate">
          {title || "Untitled Document"}
        </h1>

        <button
          onClick={() => setIsFocusMode(true)}
          disabled={isFocusMode}
          className="group flex items-center px-4 py-1.5 rounded-full text-sm font-medium border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 transition-all duration-200"
        >
          <FocusIcon active={isFocusMode} />
          Focus
          <span className="ml-2 text-xs text-zinc-500 hidden sm:inline">(Esc)</span>
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4 mt-3 sm:mt-0">

        {/* Stats Pills */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full">
            <DocumentTextIcon className="w-4 h-4 text-indigo-400" />
            <span className="text-white font-semibold text-sm">
              {wordCount.toLocaleString()}
            </span>
          </div>

          {readingTime && (
            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full">
              <ClockIcon className="w-4 h-4 text-amber-400" />
              <span className="text-white font-semibold text-sm">
                {readingTime} min
              </span>
            </div>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={handleSaveClick}
          disabled={isSaving}
          className="px-6 py-2 rounded-full font-semibold text-sm text-white 
          bg-gradient-to-r from-indigo-600 to-purple-600 
          hover:from-indigo-500 hover:to-purple-500
          shadow-lg shadow-indigo-900/30
          transition-all duration-300
          disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save"}
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold 
          bg-gradient-to-r from-emerald-600 to-teal-600 
          hover:from-emerald-500 hover:to-teal-500
          shadow-lg shadow-emerald-900/30
          transition-all duration-300
          disabled:opacity-50"
        >
          <ArrowDownTrayIcon className="w-4 h-4" />
          {isExporting ? "Exporting..." : "Export"}
        </button>

      </div>
    </header>
  );
}

export default DocumentHeader;
