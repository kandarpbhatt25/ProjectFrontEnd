import React, { useEffect, useState } from 'react';
import { EditorContent } from '@tiptap/react';
import { useWordCount } from '../WordCountContext';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  ClockIcon, 
  DocumentTextIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

const FocusMode = ({ editor, exitFocusMode, toggleFocusMode, documentTitle = "Untitled" }) => {
  const [showStats, setShowStats] = useState(true);
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const { calculateReadingTime } = useWordCount();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (typeof toggleFocusMode === "function") {
          toggleFocusMode();
        } else if (typeof exitFocusMode === "function") {
          exitFocusMode();
        }
      }
      // Toggle stats with Ctrl/Cmd + Shift + S
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'S') {
        e.preventDefault();
        setShowStats(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [exitFocusMode, toggleFocusMode]);

  useEffect(() => {
    if (editor && editor.commands && typeof editor.commands.focus === "function") {
      editor.commands.focus();
    }
  }, [editor]);

  // Update word count and reading time
  useEffect(() => {
    const updateStats = () => {
      if (editor) {
        const text = editor.getText();
        const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
        setWordCount(words);
        setReadingTime(calculateReadingTime(words));
      }
    };

    updateStats();
    editor?.on('update', updateStats);
  }, [editor, calculateReadingTime]);

  return (
    <div
      className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-black to-gray-900 flex flex-col"
      style={{ fontFamily: '"Satoshi", "Cal Sans", "Inter", sans-serif' }}
    >
      {/* Enhanced Top Bar */}
      <header className="flex justify-between items-center p-4 border-b border-gray-800 bg-black/90 backdrop-blur-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={exitFocusMode}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 rounded-lg px-3 py-2"
            aria-label="Exit Focus Mode"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span>Exit Focus</span>
          </button>
          
          <div className="h-6 w-px bg-gray-700"></div>
          
          <h1 className="text-lg font-semibold text-white truncate max-w-md">
            {documentTitle}
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          {/* Stats Toggle */}
          <button
            onClick={() => setShowStats(!showStats)}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 rounded-lg px-3 py-2"
            title="Toggle stats (Ctrl/Cmd + Shift + S)"
          >
            {showStats ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            <span className="hidden sm:inline">Stats</span>
          </button>

          {/* Word Count */}
          {showStats && (
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <div className="flex items-center space-x-1">
                <DocumentTextIcon className="w-4 h-4" />
                <span>{wordCount.toLocaleString()} words</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <ClockIcon className="w-4 h-4" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Enhanced Writing Area */}
      <main className="flex-grow overflow-auto">
        <div className="max-w-4xl mx-auto w-full p-8 sm:p-12 lg:p-16">
          <EditorContent
            editor={editor}
            className={`
              prose prose-invert max-w-none w-full
              text-white text-xl leading-relaxed tracking-wide
              bg-transparent
              min-h-[70vh]
              focus:outline-none focus:ring-0 focus:border-none
              scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent
              [&_*]:bg-transparent [&_*:focus]:bg-transparent [&_*:focus]:outline-none
              selection:bg-gray-700 selection:text-white
              
              /* Enhanced typography */
              [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:mb-8 [&_h1]:mt-12
              [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:mb-6 [&_h2]:mt-10
              [&_h3]:text-2xl [&_h3]:font-medium [&_h3]:mb-4 [&_h3]:mt-8
              [&_p]:text-xl [&_p]:leading-8 [&_p]:mb-6
              [&_ul]:text-xl [&_ul]:leading-8
              [&_ol]:text-xl [&_ol]:leading-8
              [&_blockquote]:border-l-4 [&_blockquote]:border-gray-500 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-gray-300
              [&_code]:bg-gray-800 [&_code]:px-2 [&_code]:py-1 [&_code]:rounded [&_code]:text-gray-300
              [&_pre]:bg-gray-800 [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto
            `}
            placeholder="Start writing your masterpiece..."
          />
        </div>
      </main>

      {/* Bottom Progress Bar */}
      {showStats && (
        <div className="h-1 bg-gray-800">
          <div 
            className="h-full bg-gradient-to-r from-gray-500 to-gray-600 transition-all duration-300"
            style={{ width: `${Math.min((wordCount / 1000) * 100, 100)}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default FocusMode;
