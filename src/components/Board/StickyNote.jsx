import React, { useState, useEffect, useCallback, useRef } from 'react';
import ColorPicker from './ColorPicker';
import { NOTE_TEXT_COLORS, DEFAULT_NOTE_TEXT_COLOR } from '../../utils/constants';

const NOTE_SIZE = 200;

const StickyNote = ({
  note,
  onUpdate,
  onDelete,
  onDragStart,
  onDragEnd,
  onBringToFront,
  boardRef,
  connectMode = false,
  isConnectionSelected = false,
  onSelectForConnection,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [content, setContent] = useState(note.content);
  const noteRef = useRef(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const textColor = note.textColor || DEFAULT_NOTE_TEXT_COLOR;
  
  useEffect(() => {
    setContent(note.content);
  }, [note.content]);
  
  const handleMouseDown = (e) => {
    if (connectMode) {
      e.stopPropagation();
      onSelectForConnection?.();
      return;
    }
    if (isEditing || e.target.tagName === 'TEXTAREA' || e.target.closest('button')) return;
    
    onBringToFront();
    setIsDragging(true);
    onDragStart();
    
    const rect = noteRef.current.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };
  
  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging || !boardRef.current) return;
      
      const boardRect = boardRef.current.getBoundingClientRect();
      const scrollLeft = boardRef.current.scrollLeft || 0;
      const scrollTop = boardRef.current.scrollTop || 0;
      const x = scrollLeft + e.clientX - boardRect.left - dragOffset.current.x;
      const y = scrollTop + e.clientY - boardRect.top - dragOffset.current.y;
      
      const maxX = (boardRef.current.scrollWidth || NOTE_SIZE) - NOTE_SIZE;
      const maxY = (boardRef.current.scrollHeight || NOTE_SIZE) - NOTE_SIZE;
      
      onUpdate({
        ...note,
        position: {
          x: Math.max(0, Math.min(x, maxX)),
          y: Math.max(0, Math.min(y, maxY)),
        },
      });
    },
    [isDragging, note, onUpdate, boardRef]
  );
  
  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onDragEnd();
    }
  }, [isDragging, onDragEnd]);
  
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);
  
  const handleContentClick = (e) => {
    e.stopPropagation();
    if (connectMode) {
      onSelectForConnection?.();
      return;
    }
    if (!isEditing) {
      setIsEditing(true);
    }
  };
  
  const handleContentChange = (e) => {
    setContent(e.target.value);
  };
  
  const handleBlur = () => {
    setIsEditing(false);
    if (content !== note.content) {
      onUpdate({ ...note, content });
    }
  };
  
  const rotation = (note.id.charCodeAt(0) % 5) - 2;
  
  return (
    <div
      ref={noteRef}
      className={`group absolute w-[200px] h-[200px] rounded-xl transition-all duration-300 cursor-grab ${
        isDragging
          ? 'cursor-grabbing opacity-90 scale-105 shadow-2xl'
          : 'hover:scale-105 hover:shadow-2xl'
      } ${isConnectionSelected ? 'ring-4 ring-offset-4 ring-violet-500/70' : ''} ${connectMode ? 'cursor-pointer' : ''}`}
      style={{
        backgroundColor: note.color,
        left: note.position.x,
        top: note.position.y,
        zIndex: note.zIndex,
        transform: isDragging ? 'rotate(0deg)' : `rotate(${rotation}deg)`,
        transition: isDragging ? 'none' : 'transform 0.3s ease-out, box-shadow 0.3s ease-out',
      }}
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 flex items-center justify-center">
        <div className="w-4 h-4 bg-gray-300 rounded-full shadow-lg" />
        <div className="absolute inset-0 w-4 h-4 bg-gray-300 rounded-full blur-sm opacity-50" />
      </div>
      
      <div className={`absolute top-2 right-2 flex gap-1.5 transition-all duration-300 ${
        isHovered || isEditing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
      }`}>
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTextColorPicker(false);
              setShowColorPicker(!showColorPicker);
            }}
            className="w-7 h-7 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg border border-gray-200/50 dark:border-gray-700/50"
          >
            <div
              className="w-4 h-4 rounded border-2 border-gray-300 dark:border-gray-600 shadow-sm"
              style={{ backgroundColor: note.color }}
            />
          </button>
          {showColorPicker && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowColorPicker(false)} />
              <ColorPicker
                selectedColor={note.color}
                onSelectColor={(color) => {
                  onUpdate({ ...note, color });
                  setShowColorPicker(false);
                }}
                onClose={() => setShowColorPicker(false)}
              />
            </>
          )}
        </div>
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowColorPicker(false);
              setShowTextColorPicker(!showTextColorPicker);
            }}
            className="w-7 h-7 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg border border-gray-200/50 dark:border-gray-700/50 font-semibold text-sm text-gray-800 dark:text-gray-100"
          >
            A
          </button>
          {showTextColorPicker && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowTextColorPicker(false)} />
              <ColorPicker
                selectedColor={textColor}
                onSelectColor={(color) => {
                  onUpdate({ ...note, textColor: color });
                  setShowTextColorPicker(false);
                }}
                onClose={() => setShowTextColorPicker(false)}
                colorOptions={NOTE_TEXT_COLORS}
              />
            </>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="w-7 h-7 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg border border-gray-200/50 dark:border-gray-700/50"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="p-4 pt-8 h-full rounded-xl cursor-text" onClick={handleContentClick}>
        {isEditing ? (
          <textarea
            value={content}
            onChange={handleContentChange}
            onBlur={handleBlur}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handleBlur();
              }
            }}
            className="w-full h-full bg-transparent resize-none outline-none text-base placeholder-gray-400 dark:placeholder-gray-500 font-medium leading-relaxed"
            placeholder="Write something..."
            style={{ color: textColor }}
            autoFocus
          />
        ) : (
          <p
            className="text-base whitespace-pre-wrap overflow-hidden h-full leading-relaxed font-medium"
            style={{ color: textColor }}
          >
            {content || (
              <span className="text-gray-500 dark:text-gray-400 italic font-normal">
                Click to add text...
              </span>
            )}
          </p>
        )}
      </div>
      
      <div className="absolute bottom-2 left-4 text-xs text-gray-600 dark:text-gray-400 font-medium opacity-70">
        {new Date(note.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </div>
      
      {isConnectionSelected && (
        <div className="absolute inset-0 rounded-xl pointer-events-none border-4 border-dashed border-white/70" />
      )}
    </div>
  );
};

export default StickyNote;