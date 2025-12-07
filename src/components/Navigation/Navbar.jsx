import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../Common';

const Navbar = ({ user, currentProject, onBackToDashboard, onSignOut, onOpenSettings, onOpenCalendar, darkMode }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0, arrowOffset: 0 });
  const profileButtonRef = useRef(null);
  const dropdownRef = useRef(null);
  
  // Professional dropdown position calculation with edge detection
  useEffect(() => {
    const updateDropdownPosition = () => {
      if (profileButtonRef.current) {
        const buttonRect = profileButtonRef.current.getBoundingClientRect();
        const dropdownWidth = 288; // w-72 = 18rem = 288px
        const dropdownHeight = 180; // Approximate height
        const gap = 12; // Gap between button and dropdown
        const arrowSize = 8; // Arrow size
        const padding = 16; // Viewport padding
        
        // Calculate right position (distance from right edge)
        let right = window.innerWidth - buttonRect.right;
        
        // Ensure dropdown doesn't go off-screen on the left
        const minRight = dropdownWidth + padding;
        if (right < minRight) {
          right = minRight;
        }
        
        // Calculate top position
        let top = buttonRect.bottom + gap;
        
        // Check if dropdown would go off-screen at bottom
        const spaceBelow = window.innerHeight - buttonRect.bottom;
        const spaceAbove = buttonRect.top;
        
        // If not enough space below but enough above, position above button
        if (spaceBelow < dropdownHeight + gap && spaceAbove > dropdownHeight + gap) {
          top = buttonRect.top - dropdownHeight - gap;
        } else {
          // Ensure dropdown doesn't go off-screen at bottom
          const maxTop = window.innerHeight - dropdownHeight - padding;
          if (top > maxTop) {
            top = maxTop;
          }
        }
        
        // Calculate arrow offset (center of button relative to dropdown left edge)
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const dropdownLeft = window.innerWidth - right;
        const arrowOffset = buttonCenterX - dropdownLeft - arrowSize;
        
        // Constrain arrow to dropdown bounds (keep it within reasonable range)
        const minArrowOffset = padding + arrowSize;
        const maxArrowOffset = dropdownWidth - padding - arrowSize;
        const constrainedArrowOffset = Math.max(minArrowOffset, Math.min(arrowOffset, maxArrowOffset));
        
        setDropdownPosition({
          top,
          right,
          arrowOffset: constrainedArrowOffset,
        });
      }
    };
    
    if (showDropdown) {
      // Small delay to ensure button is rendered
      const timeoutId = setTimeout(updateDropdownPosition, 0);
      
      // Update position on scroll or resize
      window.addEventListener('scroll', updateDropdownPosition, true);
      window.addEventListener('resize', updateDropdownPosition);
      
      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener('scroll', updateDropdownPosition, true);
        window.removeEventListener('resize', updateDropdownPosition);
      };
    }
  }, [showDropdown]);
  
  return (
    <>
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 transition-colors duration-300 shadow-sm dark:shadow-gray-900/20 relative" style={{ willChange: 'background-color', contain: 'layout style paint' }}>
      {/* Futuristic glow effect - Fixed to prevent wobbling */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-purple-500/5 to-pink-500/0 pointer-events-none" style={{ willChange: 'opacity' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" style={{ willChange: 'opacity' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={onBackToDashboard}>
              <div className="w-11 h-11 bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-xl group-hover:shadow-violet-500/40 group-hover:scale-105 transition-all duration-300">
                <span className="text-white text-xl group-hover:scale-110 transition-transform duration-300">📌</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent">StickyBoard</span>
            </div>
            {currentProject && (
              <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="font-medium text-gray-700 dark:text-gray-300">{currentProject.name}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {currentProject && (
              <Button variant="ghost" size="sm" onClick={onBackToDashboard}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Dashboard
              </Button>
            )}
            
            {/* Calendar Button */}
            <button
              onClick={onOpenCalendar}
              className="relative p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-violet-50 hover:to-purple-50 dark:hover:from-violet-900/30 dark:hover:to-purple-900/30 transition-all duration-300 group"
              title="Calendar"
            >
              <svg 
                className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-all duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            
            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="relative p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-violet-50 hover:to-purple-50 dark:hover:from-violet-900/30 dark:hover:to-purple-900/30 transition-all duration-300 group"
              title="Settings"
            >
              <svg 
                className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-all duration-300 group-hover:rotate-90" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            
            {/* Profile Button */}
            <button
              ref={profileButtonRef}
              onClick={() => setShowDropdown(!showDropdown)}
              className="relative flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200 group"
              aria-label="Profile menu"
            >
              <div className="relative">
                <img
                  src={user?.picture || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=8b5cf6&color=fff`}
                  alt={user?.name}
                  className="w-9 h-9 rounded-full border-2 border-violet-200 dark:border-violet-700 group-hover:border-violet-400 dark:group-hover:border-violet-500 transition-colors duration-200"
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
              </div>
              <svg 
                className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
    
    {/* Profile Dropdown - Fixed position overlay outside navbar */}
    {showDropdown && (
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 z-[90] bg-black/20 backdrop-blur-sm" 
          onClick={() => setShowDropdown(false)}
          aria-hidden="true"
        />
        
        {/* Dropdown Menu - Fixed position aligned to profile button */}
        <div 
          ref={dropdownRef}
          className="fixed z-[100] w-72 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden backdrop-blur-xl"
          style={{
            top: `${dropdownPosition.top}px`,
            right: `${dropdownPosition.right}px`,
            animation: 'dropdownFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            transformOrigin: 'top right',
          }}
        >
          {/* Arrow pointing to profile button */}
          {dropdownPosition.arrowOffset > 0 && (
            <div
              className="absolute -top-2 w-4 h-4 bg-white dark:bg-gray-800 border-l border-t border-gray-200/50 dark:border-gray-700/50 z-10"
              style={{
                left: `${dropdownPosition.arrowOffset}px`,
                transform: 'rotate(45deg)',
              }}
            />
          )}
          
          {/* Header */}
          <div className="relative p-5 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-violet-900/30 dark:via-purple-900/30 dark:to-pink-900/30 border-b border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-3">
              <img
                src={user?.picture || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=8b5cf6&color=fff`}
                alt={user?.name}
                className="w-12 h-12 rounded-full border-2 border-white dark:border-gray-700 shadow-md"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">{user?.name || 'User'}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>
          </div>
          
          {/* Menu Items */}
          <div className="p-2.5 space-y-1">
            <button
              onClick={() => {
                setShowDropdown(false);
                onSignOut();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200 font-medium group hover:shadow-sm"
            >
              <svg 
                className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-200 flex-shrink-0" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="flex-1 text-left">Sign Out</span>
            </button>
          </div>
        </div>
      </>
    )}
    </>
  );
};

export default Navbar;

