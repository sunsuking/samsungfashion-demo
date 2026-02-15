import React, { useState, useRef, useEffect, useCallback } from 'react';
import { HexColorPicker } from 'react-colorful';
import { PRESET_COLORS } from '@/lib/constants';

interface Props {
  label: string;
  value: string;
  onChange: (color: string) => void;
}

export const ColorPickerField: React.FC<Props> = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const displayValue = value.startsWith('#') ? value : value;
  const hexValue = value.startsWith('#') ? value.slice(0, 7) : '#ffffff';

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (
      popoverRef.current &&
      !popoverRef.current.contains(e.target as Node) &&
      triggerRef.current &&
      !triggerRef.current.contains(e.target as Node)
    ) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, handleClickOutside]);

  return (
    <div className="relative">
      <label className="block text-xs font-medium text-gray-600 mb-1.5">
        {label}
      </label>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 rounded-md border-2 border-gray-300 hover:border-gray-400 transition-colors cursor-pointer shrink-0"
        style={{ backgroundColor: value }}
        title={displayValue}
      />

      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute z-50 mt-2 left-0 bg-white border border-gray-200 rounded-xl p-3 shadow-2xl"
          style={{ width: 232 }}
        >
          <div className="color-picker-wrapper">
            <HexColorPicker color={hexValue} onChange={onChange} />
          </div>

          <input
            type="text"
            value={displayValue}
            onChange={(e) => onChange(e.target.value)}
            className="w-full mt-3 bg-white border border-gray-200 rounded-md px-3 py-1.5 text-gray-900 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent"
            spellCheck={false}
          />

          <div className="mt-3">
            <div className="text-xs text-gray-500 mb-1.5">프리셋</div>
            <div className="grid grid-cols-9 gap-1">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => onChange(color)}
                  className={`w-5 h-5 rounded-sm border transition-all hover:scale-110 ${
                    hexValue.toUpperCase() === color.toUpperCase()
                      ? 'border-orange-400 ring-1 ring-orange-400'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
