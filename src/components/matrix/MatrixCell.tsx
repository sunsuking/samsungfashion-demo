import React, { useState, useRef, useEffect } from 'react';
import { Check, ZoomIn, RotateCcw } from 'lucide-react';
import { GeneratedBanner, isBannerModified } from '@/types';
import BannerRenderer from './BannerRenderer';

const DRAG_THRESHOLD = 4;

interface Props {
  banner: GeneratedBanner;
  onToggleSelect: (id: string) => void;
  onPreview: (banner: GeneratedBanner) => void;
  onUpdateImageOffset: (id: string, x: number, y: number) => void;
}

const MatrixCell: React.FC<Props> = ({ banner, onToggleSelect, onPreview, onUpdateImageOffset }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // All drag state in refs to avoid stale closures in window event listeners
  const draggingRef = useRef(false);
  const pendingRef = useRef(false);
  const dragRef = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const callbacksRef = useRef({ onUpdateImageOffset, variantId: '' });
  callbacksRef.current = { onUpdateImageOffset, variantId: banner.variant.id };

  const { variant, config, selected } = banner;
  const hasOffset = config.imageOffsetX !== 0 || config.imageOffsetY !== 0;

  const thumbSize = 220;
  const scale = thumbSize / 1080;

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.cell-btn')) return;
    if (e.button !== 0) return;
    e.preventDefault();
    pendingRef.current = true;
    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      sx: config.imageOffsetX,
      sy: config.imageOffsetY,
    };
  };

  // Register window listeners once — refs ensure fresh values without re-binding
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (pendingRef.current && !draggingRef.current) {
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
          draggingRef.current = true;
          setIsDragging(true);
          pendingRef.current = false;
        }
        return;
      }
      if (!draggingRef.current) return;
      e.preventDefault();
      const dx = e.clientX - dragRef.current.x;
      const dy = e.clientY - dragRef.current.y;
      const s = 0.25;
      const nx = Math.min(50, Math.max(-50, dragRef.current.sx - dx * s));
      const ny = Math.min(50, Math.max(-50, dragRef.current.sy - dy * s));
      const { onUpdateImageOffset, variantId } = callbacksRef.current;
      onUpdateImageOffset(variantId, Math.round(nx * 10) / 10, Math.round(ny * 10) / 10);
    };

    const onMouseUp = () => {
      if (pendingRef.current || draggingRef.current) {
        pendingRef.current = false;
        draggingRef.current = false;
        setIsDragging(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    if (draggingRef.current) return;
    if ((e.target as HTMLElement).closest('.cell-btn')) return;
    onToggleSelect(variant.id);
  };

  const handleDoubleClick = () => {
    if (draggingRef.current) return;
    onPreview(banner);
  };

  const handleResetOffset = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateImageOffset(variant.id, 0, 0);
  };

  const isModified = isBannerModified(banner);

  return (
    <div className="flex flex-col shrink-0 select-none" style={{ width: thumbSize }}>
      <div className="flex items-center gap-2 mb-2">
        <div className="text-xs text-gray-600 truncate flex-1" title={variant.typeLabel}>
          {variant.typeLabel}
        </div>
        {isModified && (
          <span className="text-[10px] px-1.5 py-0.5 bg-orange-500 text-white rounded-full font-medium">
            수정됨
          </span>
        )}
      </div>

      <div
        className="relative rounded-md overflow-hidden transition-all duration-200 bg-white shadow-sm"
        style={{
          width: thumbSize,
          height: thumbSize,
          border: selected ? '2px solid #f97316' : '2px solid #e5e7eb',
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { if (!isDragging) setIsHovered(false); }}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        <div className="cell-btn checkbox-wrapper absolute top-2 right-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSelect(variant.id);
            }}
            className={`w-5 h-5 rounded border transition-all duration-200 flex items-center justify-center ${
              selected
                ? 'bg-orange-500 border-orange-500'
                : 'bg-white/90 border-gray-300 hover:border-orange-400'
            }`}
          >
            {selected && <Check className="w-3 h-3 text-white" />}
          </button>
        </div>

        {isHovered && !isDragging && (
          <button
            onClick={(e) => { e.stopPropagation(); onPreview(banner); }}
            className="cell-btn absolute top-2 left-2 z-10 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
          >
            <ZoomIn className="w-3.5 h-3.5 text-gray-700" />
          </button>
        )}

        {isHovered && !isDragging && hasOffset && (
          <button
            onClick={handleResetOffset}
            className="cell-btn absolute bottom-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            title="이미지 위치 초기화"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-700" />
          </button>
        )}

        {isDragging && (
          <div className="absolute inset-0 z-20 border-2 border-blue-400/60 rounded-md pointer-events-none" />
        )}

        <div style={{ width: thumbSize, height: thumbSize, overflow: 'hidden', pointerEvents: 'none' }}>
          <div
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              width: 1080,
              height: 1080,
            }}
          >
            <BannerRenderer variant={variant} config={config} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(MatrixCell);
