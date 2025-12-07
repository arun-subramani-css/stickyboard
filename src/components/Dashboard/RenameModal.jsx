import React, { useState, useEffect } from 'react';
import { Modal, Button } from '../Common';

const RenameModal = ({ isOpen, onClose, currentName, onRename }) => {
  const [name, setName] = useState(currentName);
  
  useEffect(() => {
    setName(currentName);
  }, [currentName]);
  
  const handleRename = () => {
    if (name.trim() && name !== currentName) {
      onRename(name.trim());
    }
    onClose();
  };
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rename Project" size="sm">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:outline-none mb-6"
        autoFocus
        onKeyDown={(e) => e.key === 'Enter' && handleRename()}
      />
      <div className="flex gap-3 justify-end">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleRename}>Save</Button>
      </div>
    </Modal>
  );
};

export default RenameModal;

