import React from 'react';

// --- SVG ICONS (as you provided) ---
const BoldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 12H9.5a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 0 0-5z" /><path d="M14 12H9.5a2.5 2.5 0 0 0 0-5h4a2.5 2.5 0 0 0 0 5z" />
  </svg>
);

const ItalicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="14" y1="4" x2="10" y2="20" /><path d="M5 20h10" /><path d="M9 4h10" />
  </svg>
);

const BulletListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const OrderedListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="10" y1="6" x2="21" y2="6" /><line x1="10" y1="12" x2="21" y2="12" /><line x1="10" y1="18" x2="21" y2="18" /><path d="M4 6h1v.01" /><path d="M4 12h1v.01" /><path d="M4 18h1v.01" />
  </svg>
);

const UndoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 14L4 9l5-5" /><path d="M20 20v-7a4 4 0 0 0-4-4H4" />
  </svg>
);

const RedoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 14l5-5-5-5" /><path d="M4 20v-7a4 4 0 0 1 4-4h12" />
  </svg>
);

// --- TOOLBAR COMPONENT ---
const TiptapToolbar = ({ editorInstance }) => {
  if (!editorInstance) return null;

  const buttonClass = (isActive, disabled) => `
    group p-2 rounded-lg mx-1 flex items-center justify-center
    ${isActive ? 'bg-gradient-to-br from-gray-800 to-gray-900 text-white shadow-lg' : 'bg-black/80 text-gray-400 hover:bg-gray-800 hover:text-white'}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-blue-700
  `;

  return (
    <div className="flex flex-wrap items-center justify-center p-3 mb-4 bg-black/90 border border-gray-800 rounded-2xl shadow-2xl backdrop-blur-md">
      <button
        onClick={() => editorInstance.chain().focus().toggleBold().run()}
        disabled={!editorInstance.can().chain().focus().toggleBold().run()}
        className={buttonClass(editorInstance.isActive('bold'), !editorInstance.can().chain().focus().toggleBold().run())}
        title="Bold"
        aria-label="Bold"
      >
        <BoldIcon />
      </button>
      <button
        onClick={() => editorInstance.chain().focus().toggleItalic().run()}
        disabled={!editorInstance.can().chain().focus().toggleItalic().run()}
        className={buttonClass(editorInstance.isActive('italic'), !editorInstance.can().chain().focus().toggleItalic().run())}
        title="Italic"
        aria-label="Italic"
      >
        <ItalicIcon />
      </button>
      <button
        onClick={() => editorInstance.chain().focus().toggleBulletList().run()}
        disabled={!editorInstance.can().chain().focus().toggleBulletList().run()}
        className={buttonClass(editorInstance.isActive('bulletList'), !editorInstance.can().chain().focus().toggleBulletList().run())}
        title="Bullet List"
        aria-label="Bullet List"
      >
        <BulletListIcon />
      </button>
      <button
        onClick={() => editorInstance.chain().focus().toggleOrderedList().run()}
        disabled={!editorInstance.can().chain().focus().toggleOrderedList().run()}
        className={buttonClass(editorInstance.isActive('orderedList'), !editorInstance.can().chain().focus().toggleOrderedList().run())}
        title="Ordered List"
        aria-label="Ordered List"
      >
        <OrderedListIcon />
      </button>
      <div className="h-6 w-px bg-gray-700 mx-3"></div>
      <button
        onClick={() => editorInstance.chain().focus().undo().run()}
        disabled={!editorInstance.can().undo()}
        className={buttonClass(false, !editorInstance.can().undo())}
        title="Undo"
        aria-label="Undo"
      >
        <UndoIcon />
      </button>
      <button
        onClick={() => editorInstance.chain().focus().redo().run()}
        disabled={!editorInstance.can().redo()}
        className={buttonClass(false, !editorInstance.can().redo())}
        title="Redo"
        aria-label="Redo"
      >
        <RedoIcon />
      </button>
    </div>
  );
};

export default TiptapToolbar;
