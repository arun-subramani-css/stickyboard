import React from 'react';
import { Modal, Button } from '../Common';

const SettingsModal = ({ isOpen, onClose, settings, onUpdateSettings }) => {
  const handleToggle = (key) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key]
    });
  };

  const handleSelect = (key, value) => {
    onUpdateSettings({
      ...settings,
      [key]: value
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="md">
      <div className="space-y-5">
        {/* Dark Mode */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-br from-gray-50 to-violet-50/30 dark:from-gray-800 dark:to-violet-900/20 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Dark Mode</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Switch to dark theme for better viewing in low light</p>
          </div>
          <button
            onClick={() => handleToggle('darkMode')}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 shadow-inner ${
              settings.darkMode ? 'bg-gradient-to-r from-violet-600 to-purple-600' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-all duration-300 ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Auto-save */}
        <div className="flex items-center justify-between p-5 bg-gradient-to-br from-gray-50 to-violet-50/30 dark:from-gray-800 dark:to-violet-900/20 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Auto-Save</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Automatically save changes to cloud</p>
          </div>
          <button
            onClick={() => handleToggle('autoSave')}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 shadow-inner ${
              settings.autoSave ? 'bg-gradient-to-r from-violet-600 to-purple-600' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-all duration-300 ${
                settings.autoSave ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Note Size */}
        <div className="p-5 bg-gradient-to-br from-gray-50 to-violet-50/30 dark:from-gray-800 dark:to-violet-900/20 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-sm">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Default Note Size</h3>
          <div className="flex gap-2">
            {['small', 'medium', 'large'].map((size) => (
              <button
                key={size}
                onClick={() => handleSelect('noteSize', size)}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  settings.noteSize === size
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-105'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:scale-105 shadow-sm'
                }`}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Board Background */}
        <div className="p-5 bg-gradient-to-br from-gray-50 to-violet-50/30 dark:from-gray-800 dark:to-violet-900/20 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-sm">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Board Background</h3>
          <div className="flex gap-2">
            {['pattern', 'solid', 'grid'].map((bg) => (
              <button
                key={bg}
                onClick={() => handleSelect('boardBackground', bg)}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  settings.boardBackground === bg
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-105'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:scale-105 shadow-sm'
                }`}
              >
                {bg.charAt(0).toUpperCase() + bg.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className="p-5 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-violet-900/30 dark:via-purple-900/30 dark:to-pink-900/30 rounded-2xl border-2 border-violet-200 dark:border-violet-800 shadow-md">
          <h3 className="font-semibold text-violet-800 dark:text-violet-200 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Keyboard Shortcuts
          </h3>
          <div className="space-y-2 text-sm text-violet-700 dark:text-violet-300">
            <p className="flex items-center gap-2"><kbd className="px-2.5 py-1 bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-sm font-mono font-semibold">N</kbd> - New note</p>
            <p className="flex items-center gap-2"><kbd className="px-2.5 py-1 bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-sm font-mono font-semibold">Esc</kbd> - Close dialogs</p>
            <p className="flex items-center gap-2"><kbd className="px-2.5 py-1 bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-sm font-mono font-semibold">Ctrl/Cmd + S</kbd> - Save project</p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={onClose} className="min-w-[100px]">Done</Button>
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;

