import React, { useEffect, useState } from "react";

// --- ICONS (all SVGs fixed) ---
const DocumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 text-gray-300">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block ml-2 text-gray-500 hover:text-gray-400">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);
const QuickNotesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 text-gray-400">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 text-gray-400">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 text-gray-400">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2 text-gray-400">
    <path d="M4 19.5v-15A2.5 2 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

// --- Inline Modal Component ---
const EarlyAccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
        <div className="bg-gradient-to-r from-blue-900 via-black to-gray-900 border border-blue-800 shadow-lg rounded-xl p-8 max-w-md w-full text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-2 right-3 text-gray-400 hover:text-white text-2xl font-bold focus:outline-none"
            aria-label="Close"
          >
            &times;
          </button>
          <h2 className="text-2xl font-bold mb-2">Early Access</h2>
          <p className="mb-4">
            The developer is actively building These Three features and magic behind the scenes.<br />
            <span className="text-blue-300 font-medium">
              Please use Basic <b>Documents flow</b> for now. it has everything you need!
            </span>
            <br />
            <span className="italic text-sm text-gray-400">
              We feel fortunate to have you on this journey.
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

const SidebarLeft = ({
  pages,
  selectedPageId,
  handlePageSelect,
  addNewPage,
  deletePage,
  quickNotes,
  setQuickNotes,
}) => {
  // Blinking notice state
  const [showWorldNotice, setShowWorldNotice] = useState(true);

  // Modal state
  const [showEarlyAccess, setShowEarlyAccess] = useState(false);

  useEffect(() => {
    setShowWorldNotice(true);
    const timer = setTimeout(() => setShowWorldNotice(false), 4000); // 5 blinks at 0.8s each
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <aside
        className={`
          w-72 bg-black/95 border-r border-gray-900 p-6
          overflow-y-auto hidden md:block flex-shrink-0
          shadow-[8px_0_32px_0_rgba(0,0,0,0.85)] backdrop-blur-lg
          transition-all duration-300
          font-sans
        `}
        style={{
          fontFamily: '"Satoshi", "Cal Sans", "Inter", sans-serif',
        }}
      >
        {/* Navigation Section (Pages) */}
        <h2 className="text-[11px] text-gray-500 uppercase tracking-widest mb-4 font-bold letter-spacing-widest select-none">
          Navigation
        </h2>
        <ul className="space-y-2 mb-8">
          <li className="text-gray-400 text-sm font-semibold flex items-center mb-2">
            <DocumentIcon /> Pages / Chapters
            <button
              onClick={addNewPage}
              className="ml-auto p-1 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
              title="Add New Page"
            >
              <PlusIcon />
            </button>
          </li>
          {pages.length > 0 ? (
            pages.map((page) => (
              <li
                key={page.id}
                className={`
                  group p-2 rounded-lg cursor-pointer flex items-center justify-between text-sm
                  ${selectedPageId === page.id
                    ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-inner'
                    : 'hover:bg-gray-900 text-gray-200'}
                  transition-all duration-200
                  font-medium
                `}
              >
                <span
                  onClick={() => handlePageSelect(page.id)}
                  className="flex-grow truncate pr-2 transition-all duration-200 group-hover:bg-gray-800/80 rounded px-1 py-0.5 relative cursor-pointer"
                  title={page.title || "Untitled Page"}
                >
                  {page.title || "Untitled Page"}
                </span>
                {selectedPageId === page.id && pages.length > 1 && (
                  <button
                    onClick={deletePage}
                    className="p-1 rounded-md hover:bg-gray-800 hover:text-red-400 transition-colors"
                    title="Delete Page"
                  >
                    <TrashIcon />
                  </button>
                )}
              </li>
            ))
          ) : (
            <li className="text-gray-500 text-sm italic p-2">No pages found. Click '+' to add one.</li>
          )}
        </ul>

        <div className="border-t border-gray-900 pt-4 mt-8">
          <h2 className="text-[11px] text-gray-500 uppercase tracking-widest mb-4 font-bold select-none">
            General
          </h2>
          <ul className="space-y-2 mb-8">
            <li className="p-2 rounded-lg hover:bg-gray-900 cursor-pointer flex items-center text-gray-200 text-sm font-medium transition-all">
              <DocumentIcon /> All Projects
            </li>
            <li className="p-2 rounded-lg hover:bg-gray-900 cursor-pointer flex items-center text-gray-200 text-sm font-medium transition-all">
              <DocumentIcon /> Templates
            </li>
          </ul>
        </div>

        {/* Quick Notes Section */}
        <div className="mt-4 pb-8 border-b border-gray-900">
          <h2 className="text-[11px] text-gray-500 uppercase tracking-widest mb-3 flex items-center font-bold select-none">
            <QuickNotesIcon /> Quick Notes
          </h2>
          <textarea
            value={quickNotes}
            onChange={(e) => setQuickNotes(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-black/80 border border-gray-800 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all resize-y min-h-[80px] shadow-inner"
            placeholder="Jot down quick thoughts, to-dos, or research links..."
            rows={4}
          ></textarea>
        </div>

        {/* World Building Features Buttons */}
        <div className="mt-8 space-y-4">
          {/* <h2 className="text-[11px] text-gray-500 uppercase tracking-widest mb-3 font-bold select-none">
            World Building Features
          </h2> */}

         

          {/* Buttons open the Early Access modal */}
          {/* <button
            onClick={() => setShowEarlyAccess(true)}
            className="w-full flex items-center justify-start p-3 bg-black/80 rounded-xl border border-gray-800
                       text-gray-300 font-semibold hover:bg-gray-900 hover:border-blue-800
                       transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <MapPinIcon /> Manage Locations
          </button>
          <button
            onClick={() => setShowEarlyAccess(true)}
            className="w-full flex items-center justify-start p-3 bg-black/80 rounded-xl border border-gray-800
                       text-gray-300 font-semibold hover:bg-gray-900 hover:border-blue-800
                       transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <UsersIcon /> Manage Characters
          </button>
          <button
            onClick={() => setShowEarlyAccess(true)}
            className="w-full flex items-center justify-start p-3 bg-black/80 rounded-xl border border-gray-800
                       text-gray-300 font-semibold hover:bg-gray-900 hover:border-blue-800
                       transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <BookIcon /> Manage Lore Wiki
          </button> */}
        </div>
      </aside>
      {/* Early Access Modal */}
      <EarlyAccessModal isOpen={showEarlyAccess} onClose={() => setShowEarlyAccess(false)} />
    </>
  );
};

export default SidebarLeft;
