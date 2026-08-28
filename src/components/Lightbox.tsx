import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectItem;
  onPrev: () => void;
  onNext: () => void;
  activeIndex: number;
  totalCount: number;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  onClose,
  project,
  onPrev,
  onNext,
  activeIndex,
  totalCount
}) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  // Swipe detection
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isSwipeLeft = distance > 50; // Next
    const isSwipeRight = distance < -50; // Prev

    if (isSwipeLeft) {
      onNext();
    } else if (isSwipeRight) {
      onPrev();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-charcoal/95 backdrop-blur-md transition-opacity duration-300 lightbox-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Project detail view for ${project.title}`}
    >
      {/* Background click listener */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl px-6 md:px-12 flex flex-col items-center">
        {/* Header Controls */}
        <div className="w-full flex justify-between items-center text-white/80 mb-4">
          <span className="text-xs font-mono tracking-widest uppercase">
            {activeIndex + 1} / {totalCount} — {project.label}
          </span>
          <button 
            onClick={onClose} 
            className="p-2 hover:text-white transition-colors duration-300 focus:outline-none"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>
        </div>

        {/* Image Display Wrapper */}
        <div 
          className="relative w-full aspect-video md:aspect-[16/10] bg-black overflow-hidden flex items-center justify-center border border-white/10"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="max-w-full max-h-full object-contain select-none"
          />

          {/* Left Arrow (Desktop Only overlay) */}
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-brand-charcoal/40 hover:bg-brand-charcoal/80 text-white rounded-full transition-all duration-300 focus:outline-none hidden md:block"
            aria-label="Previous project"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Right Arrow (Desktop Only overlay) */}
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-brand-charcoal/40 hover:bg-brand-charcoal/80 text-white rounded-full transition-all duration-300 focus:outline-none hidden md:block"
            aria-label="Next project"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Details Footer */}
        <div className="w-full text-white mt-6 max-w-3xl text-center md:text-left">
          <h3 className="font-serif text-xl md:text-2xl font-light tracking-wide mb-2">
            {project.title}
          </h3>
          <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Floating Swipe Indicator (Mobile Only) */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none md:hidden">
        <span className="text-[10px] text-white/40 uppercase tracking-widest">
          Swipe left / right to navigate
        </span>
      </div>
    </div>
  );
};
