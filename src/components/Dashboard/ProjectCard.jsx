import React, { useState } from 'react';

const ProjectCard = ({ project, onClick, onDelete, onRename, onDuplicate, onExport, onExportAsPDF }) => {
  const [showMenu, setShowMenu] = useState(false);
  const noteCount = project.notes?.length || 0;
  
  return (
    <div
      className="group relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-violet-400 dark:hover:border-violet-500 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/20 dark:hover:shadow-violet-500/30 hover:-translate-y-1 cursor-pointer overflow-hidden neon-border hover:neon-border"
      onClick={onClick}
    >
      {/* Holographic overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 holographic rounded-2xl pointer-events-none" />
      {/* Preview area */}
      <div 
        className="h-40 relative overflow-hidden"
        style={{ backgroundColor: project.color || '#f1f5f9' }}
      >
        {/* Mini note previews */}
        <div className="absolute inset-0 p-3 flex flex-wrap gap-2">
          {project.notes?.slice(0, 4).map((note, i) => (
            <div
              key={i}
              className="w-12 h-12 rounded shadow-sm"
              style={{ backgroundColor: note.color, transform: `rotate(${(i % 3 - 1) * 3}deg)` }}
            />
          ))}
          {noteCount === 0 && (
            <div className="flex items-center justify-center w-full h-full text-gray-400">
              <span className="text-4xl opacity-30">📝</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 truncate">{project.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">{noteCount} note{noteCount !== 1 ? 's' : ''}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {new Date(project.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      {/* Menu button */}
      <button
        onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
        className="absolute top-3 right-3 w-8 h-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-gray-700"
      >
        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
      
      {/* Dropdown menu */}
      {showMenu && (
        <>
          <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setShowMenu(false); }} />
          <div className="absolute top-12 right-3 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-20 min-w-[160px] scale-in">
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onRename(); }}
              className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Rename
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onDuplicate(); }}
              className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Duplicate
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onExportAsPDF(); }}
              className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Export PDF
            </button>
            <hr className="my-2 border-gray-100 dark:border-gray-700" />
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onDelete(); }}
              className="w-full px-4 py-2 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectCard;

