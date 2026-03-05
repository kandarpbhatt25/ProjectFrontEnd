import React, { useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';

const KeyboardShortcuts = ({ 
  onSave, 
  onNewDocument, 
  onToggleFocusMode, 
  onToggleSidebar,
  onUndo,
  onRedo,
  onBold,
  onItalic,
  onUnderline,
  onFind,
  onReplace
}) => {
  
  const handleKeyDown = useCallback((event) => {
    // Don't trigger shortcuts when typing in input fields
    if (event.target.tagName === 'INPUT' || 
        event.target.tagName === 'TEXTAREA' || 
        event.target.contentEditable === 'true') {
      return;
    }

    const { key, ctrlKey, shiftKey, metaKey } = event;

    // Save document (Ctrl/Cmd + S)
    if ((ctrlKey || metaKey) && key === 's') {
      event.preventDefault();
      onSave?.();
      toast.success('Document saved!', { duration: 2000 });
    }

    // New document (Ctrl/Cmd + N)
    if ((ctrlKey || metaKey) && key === 'n') {
      event.preventDefault();
      onNewDocument?.();
      toast.success('New document created!', { duration: 2000 });
    }

    // Toggle focus mode (Ctrl/Cmd + Shift + F)
    if ((ctrlKey || metaKey) && shiftKey && key === 'F') {
      event.preventDefault();
      onToggleFocusMode?.();
      toast.success('Focus mode toggled!', { duration: 2000 });
    }

    // Toggle sidebar (Ctrl/Cmd + B)
    if ((ctrlKey || metaKey) && key === 'b') {
      event.preventDefault();
      onToggleSidebar?.();
      toast.success('Sidebar toggled!', { duration: 2000 });
    }

    // Undo (Ctrl/Cmd + Z)
    if ((ctrlKey || metaKey) && !shiftKey && key === 'z') {
      event.preventDefault();
      onUndo?.();
      toast.success('Undone!', { duration: 1500 });
    }

    // Redo (Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y)
    if ((ctrlKey || metaKey) && ((shiftKey && key === 'z') || key === 'y')) {
      event.preventDefault();
      onRedo?.();
      toast.success('Redone!', { duration: 1500 });
    }

    // Find (Ctrl/Cmd + F)
    if ((ctrlKey || metaKey) && key === 'f') {
      event.preventDefault();
      onFind?.();
      toast.success('Find dialog opened!', { duration: 2000 });
    }

    // Replace (Ctrl/Cmd + H)
    if ((ctrlKey || metaKey) && key === 'h') {
      event.preventDefault();
      onReplace?.();
      toast.success('Replace dialog opened!', { duration: 2000 });
    }

    // Bold (Ctrl/Cmd + B) - Only when not toggling sidebar
    if ((ctrlKey || metaKey) && key === 'b' && !event.target.closest('.editor-content')) {
      event.preventDefault();
      onBold?.();
      toast.success('Bold applied!', { duration: 1500 });
    }

    // Italic (Ctrl/Cmd + I)
    if ((ctrlKey || metaKey) && key === 'i') {
      event.preventDefault();
      onItalic?.();
      toast.success('Italic applied!', { duration: 1500 });
    }

    // Underline (Ctrl/Cmd + U)
    if ((ctrlKey || metaKey) && key === 'u') {
      event.preventDefault();
      onUnderline?.();
      toast.success('Underline applied!', { duration: 1500 });
    }

    // Quick word count (Ctrl/Cmd + Shift + W)
    if ((ctrlKey || metaKey) && shiftKey && key === 'W') {
      event.preventDefault();
      // This will be handled by the word count context
      toast.success('Word count updated!', { duration: 1500 });
    }

    // Export to PDF (Ctrl/Cmd + Shift + P)
    if ((ctrlKey || metaKey) && shiftKey && key === 'P') {
      event.preventDefault();
      // This will be handled by the export functionality
      toast.success('Exporting to PDF...', { duration: 2000 });
    }

  }, [onSave, onNewDocument, onToggleFocusMode, onToggleSidebar, onUndo, onRedo, onBold, onItalic, onUnderline, onFind, onReplace]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return null; // This component doesn't render anything
};

// Shortcuts Help Modal Component
export const ShortcutsHelpModal = ({ isOpen, onClose }) => {
  const shortcuts = [
    {
      category: 'Document',
      shortcuts: [
        { key: 'Ctrl/Cmd + S', description: 'Save document' },
        { key: 'Ctrl/Cmd + N', description: 'New document' },
        { key: 'Ctrl/Cmd + Shift + P', description: 'Export to PDF' },
      ]
    },
    {
      category: 'Navigation',
      shortcuts: [
        { key: 'Ctrl/Cmd + B', description: 'Toggle sidebar' },
        { key: 'Ctrl/Cmd + Shift + F', description: 'Toggle focus mode' },
        { key: 'Ctrl/Cmd + F', description: 'Find text' },
        { key: 'Ctrl/Cmd + H', description: 'Find and replace' },
      ]
    },
    {
      category: 'Editing',
      shortcuts: [
        { key: 'Ctrl/Cmd + Z', description: 'Undo' },
        { key: 'Ctrl/Cmd + Shift + Z', description: 'Redo' },
        { key: 'Ctrl/Cmd + B', description: 'Bold text' },
        { key: 'Ctrl/Cmd + I', description: 'Italic text' },
        { key: 'Ctrl/Cmd + U', description: 'Underline text' },
      ]
    },
    {
      category: 'Writing',
      shortcuts: [
        { key: 'Ctrl/Cmd + Shift + W', description: 'Update word count' },
        { key: 'Ctrl/Cmd + Enter', description: 'Insert page break' },
        { key: 'Ctrl/Cmd + Shift + L', description: 'Insert list' },
      ]
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Keyboard Shortcuts</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-6">
            {shortcuts.map((category) => (
              <div key={category.category}>
                <h3 className="text-lg font-semibold text-white mb-3 border-b border-gray-700 pb-2">
                  {category.category}
                </h3>
                <div className="space-y-2">
                  {category.shortcuts.map((shortcut) => (
                    <div key={shortcut.key} className="flex justify-between items-center py-2">
                      <span className="text-gray-300">{shortcut.description}</span>
                      <kbd className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-300 font-mono">
                        {shortcut.key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-gray-700">
          <p className="text-sm text-gray-400 text-center">
            Tip: These shortcuts work globally when not typing in text fields
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcuts; 