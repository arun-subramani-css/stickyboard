import React, { useState, useEffect, useCallback, useRef } from 'react';
import StickyNote from './StickyNote';
import BoardToolbar from './BoardToolbar';
import { NOTE_COLORS, DEFAULT_NOTE_TEXT_COLOR } from '../../utils/constants';
import { generateId } from '../../utils/helpers';

const NOTE_SIZE = 200;
const ROPE_COLORS = ['#a855f7', '#ec4899', '#f97316', '#22d3ee', '#4ade80', '#facc15'];
const withDefaultTextColor = (notes = []) => notes.map((note) => ({
  ...note,
  textColor: note.textColor || DEFAULT_NOTE_TEXT_COLOR,
}));

const StickyNoteBoard = ({ project, onUpdateProject }) => {
  const [notes, setNotes] = useState(withDefaultTextColor(project.notes || []));
  const [connections, setConnections] = useState(project.connections || []);
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mousePosition, setMousePosition] = useState({ percentX: 0, percentY: 0, x: 0, y: 0 });
  const [maxZIndex, setMaxZIndex] = useState(
    Math.max(...(project.notes?.map(n => n.zIndex) || [0]), 0)
  );
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedNoteForConnection, setSelectedNoteForConnection] = useState(null);
  const [connectionColor, setConnectionColor] = useState(ROPE_COLORS[0]);
  const boardRef = useRef(null);
  
  // Mouse tracking for parallax effects + connection preview
  useEffect(() => {
    const handleMouseMove = (e) => {
      const boardEl = boardRef.current;
      if (!boardEl) return;
      const rect = boardEl.getBoundingClientRect();
      const scrollLeft = boardEl.scrollLeft || 0;
      const scrollTop = boardEl.scrollTop || 0;
      const relativeX = scrollLeft + (e.clientX - rect.left);
      const relativeY = scrollTop + (e.clientY - rect.top);
      setMousePosition({
        percentX: rect.width ? ((e.clientX - rect.left) / rect.width) * 100 : 0,
        percentY: rect.height ? ((e.clientY - rect.top) / rect.height) * 100 : 0,
        x: relativeX,
        y: relativeY
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Allow Escape to exit connection mode
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsConnecting(false);
        setSelectedNoteForConnection(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  // Sync with incoming project data
  useEffect(() => {
    setNotes(withDefaultTextColor(project.notes || []));
    setConnections(project.connections || []);
    setMaxZIndex(Math.max(...(project.notes?.map(n => n.zIndex) || [0]), 0));
  }, [project.id, project.notes, project.connections]);
  
  const updateNotes = useCallback((newNotes, updatedConnections = connections) => {
    const normalizedNotes = withDefaultTextColor(newNotes);
    setNotes(normalizedNotes);
    onUpdateProject({
      ...project,
      notes: normalizedNotes,
      connections: updatedConnections,
      updatedAt: Date.now()
    });
  }, [project, onUpdateProject, connections]);
  
  const updateConnections = useCallback((newConnections, updatedNotes = notes) => {
    setConnections(newConnections);
    onUpdateProject({
      ...project,
      notes: updatedNotes,
      connections: newConnections,
      updatedAt: Date.now()
    });
  }, [project, onUpdateProject, notes]);
  
  const addNote = (position = null) => {
    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);
    
      const newNote = {
        id: generateId(),
        content: '',
        color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)].value,
        textColor: DEFAULT_NOTE_TEXT_COLOR,
        position: position || { x: 50 + (notes.length % 5) * 30, y: 50 + (notes.length % 5) * 30 },
        zIndex: newZIndex,
        createdAt: Date.now()
      };
    
    updateNotes([...notes, newNote]);
  };
  
  const updateNote = (updatedNote) => {
    updateNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
  };
  
  const deleteNote = (noteId) => {
    const remainingNotes = notes.filter(n => n.id !== noteId);
    const remainingConnections = connections.filter(
      conn => conn.fromId !== noteId && conn.toId !== noteId
    );
    updateNotes(remainingNotes, remainingConnections);
    setSelectedNoteForConnection(prev => prev === noteId ? null : prev);
  };
  
  const bringToFront = (noteId) => {
    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);
    updateNotes(notes.map(n => n.id === noteId ? { ...n, zIndex: newZIndex } : n));
  };
  
  const clearBoard = () => {
    setSelectedNoteForConnection(null);
    setIsConnecting(false);
    updateNotes([], []);
  };
  
  const handleBoardDoubleClick = (e) => {
    if (e.target === boardRef.current) {
      const rect = boardRef.current.getBoundingClientRect();
      const scrollLeft = boardRef.current.scrollLeft || 0;
      const scrollTop = boardRef.current.scrollTop || 0;
      addNote({
        x: scrollLeft + e.clientX - rect.left - NOTE_SIZE / 2,
        y: scrollTop + e.clientY - rect.top - NOTE_SIZE / 2
      });
    }
  };
  
  const toggleConnectionMode = () => {
    setIsConnecting(prev => !prev);
    setSelectedNoteForConnection(null);
  };
  
  const handleSelectConnectionColor = (color) => {
    setConnectionColor(color);
  };
  
  const handleSelectNoteForConnection = (noteId) => {
    if (!isConnecting) return;
    if (selectedNoteForConnection === noteId) {
      setSelectedNoteForConnection(null);
      return;
    }
    if (!selectedNoteForConnection) {
      setSelectedNoteForConnection(noteId);
      return;
    }
    const exists = connections.some(
      conn =>
        (conn.fromId === selectedNoteForConnection && conn.toId === noteId) ||
        (conn.toId === selectedNoteForConnection && conn.fromId === noteId)
    );
    if (exists) {
      setSelectedNoteForConnection(null);
      setIsConnecting(false);
      return;
    }
    const newConnection = {
      id: generateId(),
      fromId: selectedNoteForConnection,
      toId: noteId,
      color: connectionColor
    };
    updateConnections([...connections, newConnection]);
    setSelectedNoteForConnection(null);
    setIsConnecting(false);
  };
  
  const handleRemoveConnection = (connectionId) => {
    updateConnections(connections.filter(conn => conn.id !== connectionId));
  };
  
  const filteredNotes = searchQuery
    ? notes.filter(n => n.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : notes;
  
  const contentWidth = Math.max(1500, boardRef.current?.scrollWidth || 1500);
  const contentHeight = Math.max(1000, boardRef.current?.scrollHeight || 1000);
  
  const getNoteById = (id) => notes.find(n => n.id === id);
  const getNoteCenter = (note) => ({
    x: note.position.x + NOTE_SIZE / 2,
    y: note.position.y + NOTE_SIZE / 2
  });
  
  const connectionPreviewLine = () => {
    if (!isConnecting || !selectedNoteForConnection) return null;
    const startNote = getNoteById(selectedNoteForConnection);
    if (!startNote) return null;
    const start = getNoteCenter(startNote);
    const endX = Math.max(0, Math.min(mousePosition.x, contentWidth));
    const endY = Math.max(0, Math.min(mousePosition.y, contentHeight));
    return (
      <line
        x1={start.x}
        y1={start.y}
        x2={endX}
        y2={endY}
        stroke={connectionColor}
        strokeWidth={4}
        strokeDasharray="8 6"
        strokeLinecap="round"
        opacity={0.7}
      />
    );
  };
  
  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-gradient-to-br from-gray-50 via-violet-50/20 to-purple-50/20 dark:from-gray-900 dark:via-violet-950/30 dark:to-purple-950/30">
      {/* Enhanced futuristic background with parallax */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ willChange: 'transform', contain: 'layout style paint' }}>
        <div 
          className="absolute w-[600px] h-[600px] bg-violet-500/20 dark:bg-violet-600/30 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            top: `${20 + mousePosition.percentY * 0.1}%`,
            left: `${15 + mousePosition.percentX * 0.1}%`,
            willChange: 'opacity, transform',
            animation: 'pulse 8s ease-in-out infinite'
          }} 
        />
        <div 
          className="absolute w-[500px] h-[500px] bg-purple-500/20 dark:bg-purple-600/30 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            bottom: `${25 + (100 - mousePosition.percentY) * 0.1}%`,
            right: `${20 + (100 - mousePosition.percentX) * 0.1}%`,
            willChange: 'opacity, transform',
            animation: 'pulse 10s ease-in-out infinite',
            animationDelay: '2s'
          }} 
        />
        <div 
          className="absolute w-[400px] h-[400px] bg-pink-500/20 dark:bg-pink-600/30 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            top: `${50 + mousePosition.percentY * 0.15}%`,
            left: `${50 + mousePosition.percentX * 0.15}%`,
            transform: 'translate(-50%, -50%)',
            willChange: 'opacity, transform',
            animation: 'pulse 9s ease-in-out infinite',
            animationDelay: '1s'
          }} 
        />
        <div 
          className="absolute inset-0 opacity-20 dark:opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: `translate(${mousePosition.percentX * 0.05}px, ${mousePosition.percentY * 0.05}px)`,
            transition: 'transform 0.3s ease-out',
            willChange: 'transform'
          }}
        />
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: `${1.5 + Math.random() * 2}px`,
              height: `${1.5 + Math.random() * 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(139, 92, 246, ${0.4 + Math.random() * 0.4}), transparent)`,
              boxShadow: `0 0 ${8 + Math.random() * 8}px rgba(139, 92, 246, 0.6)`,
              animation: `pulse ${3 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              willChange: 'opacity'
            }}
          />
        ))}
      </div>
      
      <BoardToolbar
        projectName={project.name}
        noteCount={notes.length}
        onAddNote={() => addNote()}
        onClearAll={clearBoard}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        isConnecting={isConnecting}
        selectedConnectionNoteId={selectedNoteForConnection}
        connectionColor={connectionColor}
        availableConnectionColors={ROPE_COLORS}
        onToggleConnectMode={toggleConnectionMode}
        onSelectConnectionColor={handleSelectConnectionColor}
        onCancelConnection={() => {
          setIsConnecting(false);
          setSelectedNoteForConnection(null);
        }}
      />
      
      <div
        ref={boardRef}
        className="flex-1 board-pattern relative overflow-auto z-10"
        data-scrollable
        onDoubleClick={handleBoardDoubleClick}
        style={{ cursor: isDragging ? 'grabbing' : 'default' }}
      >
        <div className="relative min-h-full min-w-full" style={{ minHeight: '1000px', minWidth: '1500px' }}>
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ minHeight: '1000px', minWidth: '1500px' }}
            viewBox={`0 0 ${contentWidth} ${contentHeight}`}
          >
            {connections.map((conn) => {
              const from = getNoteById(conn.fromId);
              const to = getNoteById(conn.toId);
              if (!from || !to) return null;
              const start = getNoteCenter(from);
              const end = getNoteCenter(to);
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2;
              return (
                <g key={conn.id} className="connection-rope">
                  <path
                    d={`M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`}
                    stroke={conn.color}
                    strokeWidth={6}
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.8}
                    style={{ filter: 'drop-shadow(0 0 6px rgba(0,0,0,0.15))' }}
                  />
                  <circle
                    cx={midX}
                    cy={midY}
                    r={10}
                    fill="#fff"
                    opacity={0.9}
                    stroke={conn.color}
                    strokeWidth={2}
                    className="pointer-events-auto cursor-pointer hover:scale-110 transition-transform duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveConnection(conn.id);
                    }}
                  />
                </g>
              );
            })}
            {connectionPreviewLine()}
          </svg>
          
          {isConnecting && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-full bg-gray-900/80 text-white text-sm shadow-xl border border-white/10 flex items-center gap-2">
              <span>{selectedNoteForConnection ? 'Select another note to connect' : 'Select the first note to connect'}</span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-white/60">Rope:</span>
                <div className="w-4 h-4 rounded-full border border-white/40" style={{ backgroundColor: connectionColor }} />
              </div>
            </div>
          )}
          
          {filteredNotes.map((note, index) => (
            <div
              key={note.id}
              className="fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <StickyNote
                note={note}
                onUpdate={updateNote}
                onDelete={() => deleteNote(note.id)}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                onBringToFront={() => bringToFront(note.id)}
                boardRef={boardRef}
                connectMode={isConnecting}
                isConnectionSelected={selectedNoteForConnection === note.id}
                onSelectForConnection={() => handleSelectNoteForConnection(note.id)}
              />
            </div>
          ))}
          
          {notes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center animate-fadeIn">
                <div className="w-24 h-24 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-500/20 backdrop-blur-xl border border-violet-200/50 dark:border-violet-800/50">
                  <span className="text-5xl opacity-70">📝</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">No notes yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-1">Click \"Add Note\" or double-click anywhere to create one</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Start organizing your ideas!</p>
              </div>
            </div>
          )}
          
          {searchQuery && filteredNotes.length === 0 && notes.length > 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center animate-fadeIn">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4 opacity-50">
                  <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-lg">No notes matching</p>
                <p className="text-violet-600 dark:text-violet-400 font-semibold">\"{searchQuery}\"</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StickyNoteBoard;
