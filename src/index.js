import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Function to enable/disable body scroll
let isAuthenticated = false;

export const setBodyScroll = (enabled) => {
  if (enabled) {
    // Allow scrolling (for landing page)
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.height = '';
  } else {
    // Prevent scrolling (for authenticated app)
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
  }
};

// Initially allow scrolling (for landing page)
setBodyScroll(true);

// Prevent scroll on touch devices - only when authenticated
document.addEventListener('touchmove', (e) => {
  if (!isAuthenticated) return; // Allow scrolling on landing page
  
  // Allow scrolling only within scrollable containers
  const target = e.target;
  const scrollable = target.closest('[data-scrollable]') || 
                    target.closest('.overflow-y-auto') ||
                    target.closest('.overflow-auto');
  
  if (!scrollable) {
    e.preventDefault();
  }
}, { passive: false });

// Prevent wheel scroll on body - only when authenticated
document.addEventListener('wheel', (e) => {
  if (!isAuthenticated) return; // Allow scrolling on landing page
  
  const target = e.target;
  const scrollable = target.closest('[data-scrollable]') || 
                    target.closest('.overflow-y-auto') ||
                    target.closest('.overflow-auto');
  
  if (!scrollable && (target === document.body || target === document.documentElement)) {
    e.preventDefault();
  }
}, { passive: false });

// Export function to update auth state
export const updateAuthState = (authenticated) => {
  isAuthenticated = authenticated;
  setBodyScroll(!authenticated);
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);