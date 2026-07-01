'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { useStories } from '../../context/StoriesContext';

export default function StoryViewer() {
  const {
    stories,
    activeStoryIndex,
    closeStoryViewer,
    nextStory,
    prevStory,
  } = useStories();

  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const timerRef = useRef<number | null>(null);
  const pointerStart = useRef<{ x: number; y: number; time: number } | null>(null);

  const isOpen = activeStoryIndex !== null;
  const currentStory = isOpen ? stories[activeStoryIndex] : null;

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeStoryViewer();
      } else if (e.key === 'ArrowRight') {
        nextStory();
      } else if (e.key === 'ArrowLeft') {
        prevStory();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, nextStory, prevStory, closeStoryViewer]);

  // Story Timer Logic
  useEffect(() => {
    if (!isOpen) return;

    // Reset progress when index changes
    setProgress(0);
  }, [activeStoryIndex, isOpen]);

  useEffect(() => {
    if (!isOpen || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = 25; // Update progress bar every 25ms
    const totalDuration = 4000; // 4 seconds per story
    const step = (intervalTime / totalDuration) * 100;

    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timerRef.current!);
          nextStory();
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen, isPaused, activeStoryIndex, nextStory]);

  if (!isOpen || !currentStory) return null;

  // Pointer gesture handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsPaused(false);
    if (!pointerStart.current) return;

    const diffX = e.clientX - pointerStart.current.x;
    const diffY = e.clientY - pointerStart.current.y;
    const duration = Date.now() - pointerStart.current.time;
    pointerStart.current = null;

    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    // 1. Check for swipe gesture
    if (absX > 40 || absY > 40) {
      if (absX > absY) {
        if (diffX > 0) {
          prevStory();
        } else {
          nextStory();
        }
      } else {
        if (diffY > 40) {
          closeStoryViewer();
        }
      }
      return;
    }

    // 2. Check for quick tap
    if (duration < 250) {
      const clickX = e.clientX;
      const width = window.innerWidth;
      
      // Tap on left 35% of screen goes back, right 65% goes forward
      if (clickX < width * 0.35) {
        prevStory();
      } else {
        nextStory();
      }
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/95 md:bg-zinc-950/90 z-50 flex items-center justify-center select-none"
      >
        {/* Background Blur Image for premium desktop feel */}
        <div className="absolute inset-0 hidden md:block opacity-40 blur-3xl pointer-events-none scale-110">
          <Image
            src={currentStory.imageUrl}
            alt="Blur background"
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* Close Button Desktop */}
        <button
          onClick={closeStoryViewer}
          className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors p-2 hidden md:block z-55"
          aria-label="Close story viewer"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Left Nav Button Desktop */}
        {activeStoryIndex > 0 && (
          <button
            onClick={prevStory}
            className="absolute left-10 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-white w-12 h-12 rounded-full hidden md:flex items-center justify-center z-55 border border-white/10"
            aria-label="Previous story"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Story Content Shell */}
        <motion.div
          initial={{ scale: 0.9, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 20, stiffness: 120 }}
          className="relative w-full h-full md:h-[85vh] md:max-w-[480px] md:rounded-xl overflow-hidden bg-black flex flex-col justify-between"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{ touchAction: 'none' }} // Disable browser touch manipulations in story viewer
        >
          {/* Top Info Bar (Progress Bars + User Profile) */}
          <div className="absolute top-0 inset-x-0 p-3 bg-gradient-to-b from-black/70 to-transparent z-40 space-y-3 pointer-events-none">
            {/* Progress Bars Container */}
            <div className="flex gap-1.5 w-full">
              {stories.map((story, index) => {
                let fillPercent = 0;
                if (index < activeStoryIndex) fillPercent = 100;
                else if (index === activeStoryIndex) fillPercent = progress;

                return (
                  <div
                    key={story.id}
                    className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-white transition-all ease-linear"
                      style={{
                        width: `${fillPercent}%`,
                        transitionDuration: index === activeStoryIndex ? '25ms' : '0s',
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* User Details */}
            <div className="flex items-center justify-between w-full pointer-events-auto">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20">
                  <Image
                    src={currentStory.user.avatar}
                    alt={currentStory.user.username}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-semibold shadow-sm">
                    {currentStory.user.username}
                  </span>
                  <span className="text-white/60 text-[10px]">Active now</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                  }}
                  className="p-1.5 text-white/80 hover:text-white transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeStoryViewer();
                  }}
                  className="p-1.5 text-white/80 hover:text-white transition-colors md:hidden"
                  aria-label="Close stories"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Visual Image */}
          <div className="relative w-full h-full flex-1">
            <Image
              src={currentStory.imageUrl}
              alt={`${currentStory.user.username}'s story`}
              fill
              className="object-cover pointer-events-none select-none"
              priority
              unoptimized
            />
          </div>

          {/* Bottom Interactive Message Bar */}
          <div className="p-4 bg-gradient-to-t from-black/80 to-transparent z-40 flex items-center gap-3 w-full pointer-events-auto">
            <input
              type="text"
              placeholder={`Reply to ${currentStory.user.username}...`}
              onClick={(e) => e.stopPropagation()}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="flex-1 bg-transparent border border-white/30 rounded-full py-2 px-4 text-white text-sm placeholder-white/60 focus:outline-none focus:border-white transition-colors"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Send dummy message
                alert('Reply sent!');
              }}
              className="text-white font-semibold text-sm hover:opacity-80 active:scale-95 transition-all px-2"
            >
              Send
            </button>
          </div>
        </motion.div>

        {/* Right Nav Button Desktop */}
        {activeStoryIndex < stories.length - 1 && (
          <button
            onClick={nextStory}
            className="absolute right-10 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-white w-12 h-12 rounded-full hidden md:flex items-center justify-center z-55 border border-white/10"
            aria-label="Next story"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
