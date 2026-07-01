import React from 'react';

export default function StorySkeleton() {
  return (
    <div className="flex gap-4 p-4 overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black w-full">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-col items-center space-y-2 shrink-0 animate-pulse">
          <div className="w-[66px] h-[66px] rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="w-14 h-2 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}
