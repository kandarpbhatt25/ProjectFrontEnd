// CollapsibleSidebarSection.jsx
import React, { useState } from 'react';

const CollapsibleSidebarSection = ({ title, children, initialOpen = true }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <div className="bg-zinc-900 rounded-lg shadow-xl border border-zinc-800 transition-all duration-300 ease-in-out">
      <button
        className="w-full flex justify-between items-center p-5 text-xl font-semibold text-zinc-100 hover:bg-zinc-800 transition-colors duration-200 rounded-t-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {title}
        <svg
          className={`w-6 h-6 text-zinc-400 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-max-height duration-300 ease-in-out ${
          isOpen ? 'max-h-screen' : 'max-h-0' // Using max-h-screen for smooth height transition
        }`}
      >
        <div className="p-5 border-t border-zinc-800">
          {children}
        </div>
      </div>
    </div>
  );
};

export default CollapsibleSidebarSection;