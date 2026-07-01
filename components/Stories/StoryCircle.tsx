'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Story } from '../../types';
import { useStories } from '../../context/StoriesContext';

interface StoryCircleProps {
  story: Story;
}

export default function StoryCircle({ story }: StoryCircleProps) {
  const { viewedStoryIds, openStoryViewer } = useStories();
  const isViewed = viewedStoryIds.has(story.id);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openStoryViewer(story.id);
    }
  };

  return (
    <button
      onClick={() => openStoryViewer(story.id)}
      onKeyDown={handleKeyDown}
      className="flex flex-col items-center space-y-1.5 shrink-0 focus:outline-none group relative"
      aria-label={`View ${story.user.username}'s story`}
    >
      {/* Ring container */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        className={`relative w-[68px] h-[68px] rounded-full p-[2.5px] flex items-center justify-center transition-all ${
          isViewed
            ? 'bg-zinc-300 dark:bg-zinc-800'
            : 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600'
        } focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-zinc-500`}
      >
        {/* Inner black/white gap */}
        <div className="w-full h-full rounded-full bg-white dark:bg-black p-[2px] flex items-center justify-center">
          <div className="relative w-full h-full rounded-full overflow-hidden">
            <Image
              src={story.user.avatar}
              alt={`${story.user.username}'s avatar`}
              fill
              sizes="64px"
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              unoptimized // picsum photos doesn't need nextjs resizing service optimizations for simple static loading
            />
          </div>
        </div>
      </motion.div>

      {/* Username */}
      <span className="text-xs font-normal text-zinc-700 dark:text-zinc-300 truncate max-w-[74px] text-center">
        {story.user.username}
      </span>
    </button>
  );
}
