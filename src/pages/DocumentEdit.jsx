// ✅ Imports 
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import { useWordCount } from "../components/WordCountContext";
import { useNotifications } from "../components/NotificationContext";
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Helmet } from "react-helmet";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

// ✅ Subcomponents
import DocumentHeader from '../components/Editor/DocumentHeader';
import SidebarLeft from '../components/Editor/SidebarLeft';
import MainWritingArea from '../components/Editor/MainWritingArea';
import SidebarRight from '../components/Editor/SidebarRight';
import FocusMode from '../components/Editor/FocusMode';
import KeyboardShortcuts, { ShortcutsHelpModal } from '../components/KeyboardShortcuts';
import { DocumentEditSkeleton } from '../components/SkeletonUI';

const API_BASE_URL = import.meta.env.VITE_BASE_URL;



function DocumentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { updateWordCount, calculateReadingTime } = useWordCount();
  const { success, error: showError, info } = useNotifications();

  const [documentData, setDocumentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState("");
  const [pages, setPages] = useState([]);
  const [selectedPageId, setSelectedPageId] = useState(null);
  const [quickNotes, setQuickNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showSidebarLeft, setShowSidebarLeft] = useState(true);
  const [showSidebarRight, setShowSidebarRight] = useState(true);

  // 🔥 ESC key toggles Focus Mode
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFocusMode(fm => !fm);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p></p>',
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none',
        spellcheck: 'true',
        'data-gramm': 'false', // Disable Grammarly if present
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setPages(prevPages => {
        return prevPages.map(page => {
          if (page.id === selectedPageId && page.content !== html) {
            return { ...page, content: html };
          }
          return page;
        });
      });
      // Debounce word count update
      if (editor._debounceTimeout) clearTimeout(editor._debounceTimeout);
      editor._debounceTimeout = setTimeout(() => {
        const text = editor.getText();
        const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
        updateWordCount(words);
      }, 200);
    },
    onFocus: ({ editor }) => {
      // Ensure proper focus handling
      editor.commands.focus();
    },
    onBlur: ({ editor }) => {
      // Handle blur if needed
    }
  });

  // Set initial editor content when a new page is selected
  useEffect(() => {
    if (editor && selectedPageId) {
      const currentPage = pages.find(p => p.id === selectedPageId);
      if (currentPage && currentPage.content !== editor.getHTML()) {
        editor.commands.setContent(currentPage.content || '<p></p>', false);
      }
    }
  }, [editor, selectedPageId, pages]);

  const { wordCount, charCount, readingTime } = useMemo(() => {
    let fullText = title;
    pages.forEach(p => {
      const div = document.createElement("div");
      div.innerHTML = p.content;
      fullText += " " + div.textContent;
    });
    const words = fullText.trim().split(/\s+/).filter(Boolean);
    return {
      wordCount: words.length,
      charCount: fullText.length,
      readingTime: calculateReadingTime(words.length),
    };
  }, [title, pages, calculateReadingTime]);
useEffect(() => {
  setLoading(false);
  setTitle("Dev Test Document");
  setPages([
    {
      id: "page-1",
      title: "Main",
      content: "<p>Hello from dev mode.</p>"
    }
  ]);
  setSelectedPageId("page-1");
}, []);

  // useEffect(() => {
  //   const fetchDocument = async () => {
  //     if (!id || !currentUser?._id) {
  //       showError("Error", "Missing document ID or user");
  //       setLoading(false);
  //       return;
  //     }

  //     try {
  //       const res = await axios.get(`${API_BASE_URL}/api/v1/documents/${id}`, {
  //         withCredentials: true,
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  //         }
  //       });

  //       const doc = res.data.data;
  //       setDocumentData(doc);
  //       setTitle(doc.title || "");

  //       const initialPages = Array.isArray(doc.pages) && doc.pages.length > 0
  //         ? doc.pages
  //         : [{
  //             id: `page-${Date.now()}`,
  //             title: "Main",
  //             content: "<p></p>"
  //           }];

  //       setPages(initialPages);
  //       setSelectedPageId(initialPages[0].id);

  //     } catch (err) {
  //       console.error(err);
  //       showError("Error", "Failed to load document. Check backend or authorization.");
  //       setError("Failed to load document. Check backend or authorization.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchDocument();
  // }, [id, currentUser?._id]);

  const handleTitleChange = useCallback(e => setTitle(e.target.value), []);
  const handlePageSelect = useCallback(pageId => setSelectedPageId(pageId), []);

  const addNewPage = useCallback(() => {
  const newPage = {
    id: `page-${Date.now()}`,
    title: `New Page ${pages.length + 1}`,
    content: "<p></p>"
  };
  setPages(prev => [...prev, newPage]);
  setSelectedPageId(newPage.id);
  success("Page Added", "New page added successfully!");
  return newPage.id; // ✅ Return the new page's id!
}, [pages]);


  const deletePage = useCallback(() => {
    if (!selectedPageId) return showError("Error", "No page selected");
    if (pages.length === 1) return showError("Error", "Cannot delete last page");
    if (!window.confirm("Delete this page permanently?")) return;

    setPages(prev => {
      const updated = prev.filter(p => p.id !== selectedPageId);
      const nextPage = updated[0]?.id;
          setSelectedPageId(nextPage);
    return updated;
  });
  success("Page Deleted", "Page deleted successfully!");
  }, [selectedPageId, pages]);

  const saveDocument = useCallback(async () => {
    if (!documentData) {
      showError("Error", "No document to save");
      return;
    }

    const updatePayload = {
      title,
      notes: [],
      pages: pages.map(p => ({
        id: p.id,
        title: p.title,
        content: p.content,
        _id: p._id || undefined
      })),
      worldBuilding: {
        locations: documentData.worldBuilding?.locations || [],
        characters: documentData.worldBuilding?.characters || [],
        loreWiki: documentData.worldBuilding?.loreWiki || [],
      }
    };

    try {
      setIsSaving(true);
      await axios.put(`${API_BASE_URL}/api/v1/documents/${documentData._id}`, updatePayload, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`
        }
      });
      success("Document Saved", "Document saved successfully!");
    } catch (err) {
      console.error("Save error:", err);
      showError("Save Failed", "Save failed. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }, [documentData, title, pages]);

  // Keyboard shortcut handlers
  const handleNewDocument = useCallback(() => {
    if (window.confirm("Create a new document? Current changes will be saved.")) {
      saveDocument().then(() => {
        navigate('/creator');
      });
    }
  }, [saveDocument, navigate]);

  const handleToggleFocusMode = useCallback(() => {
    setIsFocusMode(prev => !prev);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    // This will be handled by the sidebar components
    info("Coming Soon", "Sidebar toggle functionality coming soon!");
  }, [info]);

  const handleUndo = useCallback(() => {
    editor?.commands.undo();
  }, [editor]);

  const handleRedo = useCallback(() => {
    editor?.commands.redo();
  }, [editor]);

  const handleBold = useCallback(() => {
    editor?.chain().focus().toggleBold().run();
  }, [editor]);

  const handleItalic = useCallback(() => {
    editor?.chain().focus().toggleItalic().run();
  }, [editor]);

  const handleUnderline = useCallback(() => {
    editor?.chain().focus().toggleUnderline().run();
  }, [editor]);

  const handleFind = useCallback(() => {
    info("Coming Soon", "Find functionality coming soon!");
  }, [info]);

  const handleReplace = useCallback(() => {
    info("Coming Soon", "Replace functionality coming soon!");
  }, [info]);

  if (loading) {
    return <DocumentEditSkeleton />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter flex flex-col">
      <Helmet>
        <title>Torna | {title || 'Document Edit'}</title>
        <meta
          name="description"
          content="Edit your document on Torna."
        />
        <meta property="og:title" content="Torna" />
        <meta property="og:description" content="Create and organize your writing projects with ease." />
        <meta property="og:image" content="https://torna.tech/og-image.png" />
        <meta property="og:url" content="https://torna.tech/documents/${documentData?._id}/edit" />
      </Helmet>

      {/* Keyboard Shortcuts */}
      <KeyboardShortcuts
        onSave={saveDocument}
        onNewDocument={handleNewDocument}
        onToggleFocusMode={handleToggleFocusMode}
        onToggleSidebar={handleToggleSidebar}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onBold={handleBold}
        onItalic={handleItalic}
        onUnderline={handleUnderline}
        onFind={handleFind}
        onReplace={handleReplace}
      />

      {/* Focus Mode */}
      {isFocusMode && (
        <FocusMode
          editor={editor}
          exitFocusMode={() => setIsFocusMode(false)}
          toggleFocusMode={handleToggleFocusMode}
          documentTitle={title}
        />
      )}

      {/* Main Editor Interface */}
      {!isFocusMode && (
        <>
          <DocumentHeader
            title={title}
            wordCount={wordCount}
            readingTime={readingTime}
            isSaving={isSaving}
            isFocusMode={isFocusMode}
            setIsFocusMode={setIsFocusMode}
            saveDocument={saveDocument}
            pages={pages}
            onShowShortcuts={() => setShowShortcuts(true)}
          />
          
          <div className="flex flex-1 overflow-hidden bg-gray-950 border-l border-r border-gray-800 shadow-xl rounded-none relative">
            {/* Left Sidebar Toggler */}
            <button
              className="absolute left-0 top-1/2 z-20 -translate-y-1/2 bg-gray-900 border border-gray-800 rounded-r-lg p-1 hover:bg-gray-800 transition lg:block hidden"
              style={{ left: showSidebarLeft ? '20rem' : '0.5rem' }}
              onClick={() => setShowSidebarLeft(v => !v)}
              aria-label={showSidebarLeft ? 'Hide left sidebar' : 'Show left sidebar'}
            >
              <ChevronLeftIcon className={`w-5 h-5 text-gray-400 transition-transform ${showSidebarLeft ? '' : 'rotate-180'}`} />
            </button>
            {/* Left Sidebar */}
            {showSidebarLeft && (
              <SidebarLeft
                pages={pages}
                selectedPageId={selectedPageId}
                handlePageSelect={handlePageSelect}
                addNewPage={addNewPage}
                deletePage={deletePage}
                quickNotes={quickNotes}
                setQuickNotes={setQuickNotes}
                docId={id}
                navigate={navigate}
              />
            )}
            {/* Main Writing Area */}
            <MainWritingArea
              isFocusMode={isFocusMode}
              setIsFocusMode={setIsFocusMode}
              title={title}
              handleTitleChange={handleTitleChange}
              selectedPageId={selectedPageId}
              pages={pages}
              setPages={setPages}
              editor={editor}
            />
            {/* Right Sidebar */}
            {showSidebarRight && (
              <SidebarRight
                wordCount={wordCount}
                charCount={charCount}
                readingTime={readingTime}
              />
            )}
            {/* Right Sidebar Toggler */}
            <button
              className="absolute right-0 top-1/2 z-20 -translate-y-1/2 bg-gray-900 border border-gray-800 rounded-l-lg p-1 hover:bg-gray-800 transition lg:block hidden"
              style={{ right: showSidebarRight ? '20rem' : '0.5rem' }}
              onClick={() => setShowSidebarRight(v => !v)}
              aria-label={showSidebarRight ? 'Hide right sidebar' : 'Show right sidebar'}
            >
              <ChevronRightIcon className={`w-5 h-5 text-gray-400 transition-transform ${showSidebarRight ? '' : 'rotate-180'}`} />
            </button>
          </div>
        </>
      )}

      {/* Modals */}
      <ShortcutsHelpModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />
    </div>
  );
}

export default DocumentEdit;
