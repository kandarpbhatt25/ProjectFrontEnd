import React, { useMemo, useRef, useEffect, useState } from 'react';
import { EditorContent } from '@tiptap/react';
import TiptapToolbar from './TiptopToolbar.jsx';
import FocusMode from './FocusMode.jsx';

const MainWritingArea = ({
  isFocusMode,
  setIsFocusMode,
  selectedPageId,
  pages,
  setPages,
  editor
}) => {
  const currentPage = useMemo(
    () => pages.find((p) => p.id === selectedPageId) || {},
    [pages, selectedPageId]
  );

  const editorSectionRef = useRef(null);

  const [showRenameHint, setShowRenameHint] = useState(false);

  // Show the hint for ~4 seconds (5 blinks at 0.8s each)
  useEffect(() => {
    if (selectedPageId && pages.length > 0) {
      setShowRenameHint(true);
      const timer = setTimeout(() => setShowRenameHint(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [selectedPageId, pages.length]);

  const handlePageTitleChange = (e) => {
    const updatedTitle = e.target.value;
    setPages((prevPages) =>
      prevPages.map((page) =>
        page.id === selectedPageId ? { ...page, title: updatedTitle } : page
      )
    );
  };

  // Click anywhere to write - improved to not interfere with text selection
  const handleEditorSectionClick = (e) => {
    if (!editor) return;
    
    // Don't interfere if clicking inside the editor content
    if (e.target.closest('.ProseMirror')) return;
    
    const pmRoot = editorSectionRef.current.querySelector('.ProseMirror');
    if (!pmRoot) return;
    
    const { top, left, right, bottom } = pmRoot.getBoundingClientRect();
    const x = e.clientX, y = e.clientY;
    const clickedInside = (
      x >= left && x <= right &&
      y >= top && y <= bottom
    );
    
    if (clickedInside) return;
    
    // Only focus if clicking outside the editor content
    editor.commands.focus('end');
    const doc = editor.state.doc;
    const lastNode = doc.lastChild;
    if (!lastNode || lastNode.type.name !== 'paragraph' || lastNode.textContent.length > 0) {
      editor.commands.insertContent('\n');
    }
  };

  // Enhanced editor configuration for better text selection
  useEffect(() => {
    if (!editor || !editor.view) return;
    
    const SCROLL_THRESHOLD = 80;
    const SCROLL_MARGIN = 40;
    
    const setScrollProps = () => {
      editor.view.scrollThreshold = SCROLL_THRESHOLD;
      editor.view.scrollMargin = SCROLL_MARGIN;
    };
    
    setScrollProps();
    window.addEventListener('resize', setScrollProps);
    
    return () => window.removeEventListener('resize', setScrollProps);
  }, [editor]);

  if (isFocusMode) {
    return (
      <FocusMode
        editor={editor}
        exitFocusMode={() => setIsFocusMode(false)}
      />
    );
  }

  return (
    <main
      className={`
        relative flex flex-col p-0 sm:p-8 overflow-y-auto transition-all duration-300
        bg-black border-x border-gray-900 scroll-smooth min-h-screen flex-1
      `}
      style={{
        boxShadow: '0 4px 32px 0 rgba(0,0,0,0.90)',
        backdropFilter: 'blur(2px)',
      }}
    >
      {/* Page Title Input */}
      {selectedPageId && pages.length > 0 && (
        <>
          <input
            type="text"
            value={currentPage.title || ""}
            onChange={handlePageTitleChange}
            placeholder="Title"
            className="mb-2 text-2xl font-semibold bg-black border-b border-gray-800 text-gray-200 placeholder-gray-600
              focus:outline-none focus:ring-0 focus:border-none px-2 py-1 rounded transition-colors duration-200"
            aria-label="Page Title"
            autoFocus
          />
          {showRenameHint && (
            <div className="mb-6 text-sm text-blue-400 font-medium rename-blink">
              Rename your pages from here only. Changes are instant!
            </div>
          )}
        </>
      )}

      {/* Toolbar */}
      <div className="mb-6">
        <TiptapToolbar editorInstance={editor} />
      </div>

      {/* Editor Area */}
      <section
        ref={editorSectionRef}
        className={`
          flex-1 w-full rounded-3xl overflow-y-auto shadow-2xl border border-gray-800 bg-black transition-all duration-300
          cursor-text relative
        `}
        aria-label="Main Writing Area"
        style={{
          minHeight: '500px',
          maxHeight: '70vh',
        }}
        onClick={handleEditorSectionClick}
      >
        <EditorContent
          editor={editor}
          className={`
            prose prose-invert max-w-none w-full
            text-white text-lg leading-relaxed tracking-wide
            transition-shadow duration-300 ease-in-out
            placeholder-gray-400
            min-h-[500px] md:min-h-[700px] lg:min-h-[900px]
            p-6 md:p-12
            bg-black
            cursor-text
            scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-black
            focus:outline-none focus:ring-0 focus:border-none
            [&_*]:bg-black
            [&_*:focus]:bg-black
            [&_*:focus]:outline-none
            [&_p:focus]:bg-black
            [&_p:focus]:outline-none
            selection:bg-gray-700 selection:text-white
            [&_.ProseMirror]:select-text
            [&_.ProseMirror]:cursor-text
            [&_.ProseMirror]:user-select-text
            [&_.ProseMirror]:-webkit-user-select-text
            [&_.ProseMirror]:-moz-user-select-text
            [&_.ProseMirror]:-ms-user-select-text
          `}
          placeholder="Start writing your masterpiece..."
        />
      </section>

      {/* Motivational Quote */}
      <footer className="mt-8 text-center text-gray-600 italic text-base select-none">
        <span className="opacity-80">"Every word is a step forward."</span>
      </footer>

      {/* Enhanced styles for better text selection */}
      <style>
        {`
          .rename-blink {
            animation: rename-blink 1.5s linear 0s 5 alternate;
          }
          @keyframes rename-blink {
            0%   { opacity: 1; }
            50%  { opacity: 0.2; }
            100% { opacity: 1; }
          }
          
          /* Enhanced text selection styles */
          .ProseMirror {
            user-select: text !important;
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            cursor: text !important;
            outline: none !important;
            box-shadow: none !important;
            border-color: transparent !important;
          }
          
          .ProseMirror * {
            user-select: text !important;
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            cursor: text !important;
          }
          
          .ProseMirror:focus,
          .ProseMirror-focused,
          .ProseMirror *:focus,
          .ProseMirror *:focus-visible,
          .ProseMirror *:active {
            outline: none !important;
            box-shadow: none !important;
            border-color: transparent !important;
          }
          
          /* Remove blue border from writing area */
          [aria-label="Main Writing Area"]:focus,
          [aria-label="Main Writing Area"]:focus-visible,
          [aria-label="Main Writing Area"]:active {
            outline: none !important;
            box-shadow: none !important;
            border-color: transparent !important;
          }
          
          /* Ensure text selection works properly */
          .ProseMirror p,
          .ProseMirror h1,
          .ProseMirror h2,
          .ProseMirror h3,
          .ProseMirror h4,
          .ProseMirror h5,
          .ProseMirror h6,
          .ProseMirror li,
          .ProseMirror blockquote {
            user-select: text !important;
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            cursor: text !important;
          }
          
          /* Fix for Ctrl+A selection */
          .ProseMirror-focused {
            user-select: text !important;
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
          }
        `}
      </style>
    </main>
  );
};

export default MainWritingArea;
