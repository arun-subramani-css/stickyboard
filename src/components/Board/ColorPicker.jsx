import React from 'react';
import { NOTE_COLORS } from '../../utils/constants';

const ColorPicker = ({
  selectedColor,
  onSelectColor,
  onClose,
  colorOptions = NOTE_COLORS
}) => (
  <div className="absolute top-full left-0 mt-2 p-3 bg-white rounded-xl shadow-xl border border-gray-100 z-50 scale-in">
    <div className="grid grid-cols-4 gap-2">
      {colorOptions.map((color) => (
        <button
          key={color.value}
          onClick={() => { onSelectColor(color.value); onClose(); }}
          className={`w-8 h-8 rounded-lg transition-all hover:scale-110 ${selectedColor === color.value ? 'ring-2 ring-violet-500 ring-offset-2' : ''}`}
          style={{ backgroundColor: color.value }}
          title={color.name}
        />
      ))}
    </div>
  </div>
);

export default ColorPicker;

