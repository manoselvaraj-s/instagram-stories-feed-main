'use client';

import React, { useRef, useState, useEffect } from 'react';
import StoryCircle from './StoryCircle';
import StorySkeleton from '../Skeleton/StorySkeleton';
import { useStories } from '../../context/StoriesContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function StoriesTray() {
  const { stories, loading } = useStories();
  const trayRef = useRef<HTMLDivElement>(null);
  
  // Drag states
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });
  const hasMoved = useRef(false);

  // Scroll arrows state
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const updateArrows = () => {
    if (!trayRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trayRef.current;
    setShowLeftArrow(scrollLeft > 5);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
  };

  useEffect(() => {
    if (!loading && stories.length > 0) {
      // Small timeout to allow render completion
      const timer = setTimeout(updateArrows, 100);
      return () => clearTimeout(timer);
    }
  }, [loading, stories]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trayRef.current) return;
    if (e.button !== 0) return; // Left click only
    
    setIsDragging(true);
    hasMoved.current = false;
    dragStart.current = {
      x: e.clientX,
      scrollLeft: trayRef.current.scrollLeft
    };
    trayRef.current.style.scrollBehavior = 'auto';
    trayRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trayRef.current) return;
    
    const dx = e.clientX - dragStart.current.x;
    if (Math.abs(dx) > 5) {
      hasMoved.current = true;
    }
    
    trayRef.current.scrollLeft = dragStart.current.scrollLeft - dx;
    updateArrows();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (trayRef.current) {
      trayRef.current.style.scrollBehavior = 'smooth';
      trayRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handleScrollClick = (direction: 'left' | 'right') => {
    if (!trayRef.current) return;
    const { clientWidth } = trayRef.current;
    const amount = direction === 'left' ? -clientWidth * 0.6 : clientWidth * 0.6;
    trayRef.current.style.scrollBehavior = 'smooth';
    trayRef.current.scrollLeft += amount;
    // Wait for smooth scroll to finish then update
    setTimeout(updateArrows, 350);
  };

  if (loading) {
    return <StorySkeleton />;
  }

  return (
    <div className="relative w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-4 sticky top-[53px] md:top-0 z-30 select-none">
      {/* Scroll Left Arrow */}
      {showLeftArrow && (
        <button
          onClick={() => handleScrollClick('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:scale-105 active:scale-95 transition-all w-8 h-8 rounded-full flex items-center justify-center shadow-md z-40 text-zinc-700 dark:text-zinc-300 hidden md:flex"
          aria-label="Scroll stories left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {/* Tray container */}
      <div
        ref={trayRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onScroll={updateArrows}
        className={`flex gap-4 px-6 overflow-x-auto scrollbar-none snap-x snap-mandatory cursor-grab active:cursor-grabbing`}
        style={{
          touchAction: 'pan-y', // Enable vertical scrolling of page on touch screens
        }}
      >
        {stories.map((story) => (
          <div
            key={story.id}
            className="snap-start"
            onClickCapture={(e) => {
              if (hasMoved.current) {
                e.stopPropagation();
                e.preventDefault();
              }
            }}
          >
            <StoryCircle story={story} />
          </div>
        ))}
      </div>

      {/* Scroll Right Arrow */}
      {showRightArrow && (
        <button
          onClick={() => handleScrollClick('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:scale-105 active:scale-95 transition-all w-8 h-8 rounded-full flex items-center justify-center shadow-md z-40 text-zinc-700 dark:text-zinc-300 hidden md:flex"
          aria-label="Scroll stories right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
