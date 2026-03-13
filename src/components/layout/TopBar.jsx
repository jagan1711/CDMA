import React from 'react';

export const TopBar = ({ onOpenSidebar }) => {
  return (
    <header className="h-14 flex items-center justify-between px-4 md:px-6">
      <div className="min-w-0 flex items-center gap-3">
        <button
          className="md:hidden h-9 w-9 rounded-full border border-border overflow-hidden bg-surface flex items-center justify-center hover:bg-surface2 transition-colors duration-150"
          aria-label="Open sidebar"
          onClick={onOpenSidebar}
        >
          <span className="text-sm">☰</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="h-9 w-9 rounded-full border border-border overflow-hidden bg-surface flex items-center justify-center hover:bg-surface2 transition-colors duration-150"
          aria-label="Open profile menu"
        >
          <span className="text-xs font-medium text-text">J</span>
        </button>
      </div>
    </header>
  );
};