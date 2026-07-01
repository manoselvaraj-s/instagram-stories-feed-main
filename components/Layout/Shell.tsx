'use client';

import React from 'react';
import Navigation from './Navigation';
import StoryViewer from '../StoryViewer/StoryViewer';

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
      {/* Navigation side/bottom/top panels */}
      <Navigation />

      {/* Main App Grid Offset */}
      <div className="md:pl-[72px] lg:pl-[244px] pb-[53px] md:pb-0 min-h-screen">
        <main className="w-full max-w-[935px] mx-auto pt-[53px] md:pt-0 px-0 md:px-4">
          {children}
        </main>
      </div>

      {/* Story Viewer Modal Layer */}
      <StoryViewer />
    </div>
  );
}
