import React, { useState } from 'react';
import { Button, ConfirmDialog } from '../Common';

const BoardToolbar = ({
  projectName,
  noteCount,
  onAddNote,
  onClearAll,
  onSearch,
  searchQuery,
  isConnecting,
  selectedConnectionNoteId,
  connectionColor,
  availableConnectionColors = [],
  onToggleConnectMode,
  onSelectConnectionColor,
  onCancelConnection
}) => {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  
  return (
    <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-2xl border-b border-gray-200/50 dark:border-gray-700/50 px-4 py-4 transition-all duration-300 shadow-lg shadow-violet-500/5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10 dark:from-violet-500/20 dark:via-purple-500/20 dark:to-pink-500/20 rounded-xl border border-violet-200/50 dark:border-violet-800/50 backdrop-blur-sm">
            <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse shadow-lg shadow-violet-500/50" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
              {projectName}
            </span>
          </div>
          <Button 
            onClick={onAddNote} 
            className="shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            <svg className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">Add Note</span>
          </Button>
          <div className="px-4 py-2 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/30 dark:to-purple-900/30 rounded-xl border border-violet-200 dark:border-violet-800 shadow-sm">
            <span className="text-violet-700 dark:text-violet-300 font-bold text-sm">
              {noteCount} {noteCount === 1 ? 'note' : 'notes'}
            </span>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 justify-end">
          <div className="relative group">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 transition-colors group-focus-within:text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-violet-400 dark:focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 w-48 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 shadow-sm hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          {noteCount > 0 && (
            <Button 
              variant="ghost" 
              onClick={() => setShowClearConfirm(true)}
              className="hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span className="hidden sm:inline">Clear All</span>
            </Button>
          )}
          
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl border border-gray-200/60 dark:border-gray-700/60 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Rope</span>
              <div className="flex items-center gap-1.5">
                {availableConnectionColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => onSelectConnectionColor(color)}
                    className={`w-5 h-5 rounded-full border-2 transition-transform duration-200 ${connectionColor === color ? 'scale-110 border-white shadow-lg' : 'border-white/40'} ${!isConnecting ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer hover:scale-110'}`}
                    style={{ backgroundColor: color }}
                    disabled={!isConnecting}
                  />
                ))}
              </div>
            </div>
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700" />
            <div className="flex items-center gap-2">
              {selectedConnectionNoteId && (
                <span className="text-xs text-violet-600 dark:text-violet-300 font-semibold">First note selected</span>
              )}
              <Button
                variant={isConnecting ? 'primary' : 'secondary'}
                onClick={onToggleConnectMode}
                className={`flex items-center gap-2 ${isConnecting ? 'shadow-lg shadow-violet-500/30' : ''}`}
              >
                <svg className={`w-4 h-4 ${isConnecting ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8l10 8M17 8l-10 8" />
                </svg>
                {isConnecting ? 'Connecting...' : 'Connect Notes'}
              </Button>
              {isConnecting && (
                <Button variant="ghost" onClick={onCancelConnection}>
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <ConfirmDialog
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={() => { onClearAll(); setShowClearConfirm(false); }}
        title="Clear All Notes"
        message="Are you sure you want to delete all notes in this project? This action cannot be undone."
        confirmText="Clear All"
        danger
      />
    </div>
  );
};

export default BoardToolbar;
