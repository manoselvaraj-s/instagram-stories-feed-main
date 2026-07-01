import React from 'react';

export default function PostSkeleton() {
  return (
    <div className="w-full max-w-lg mx-auto bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-none md:rounded-lg mb-6 overflow-hidden animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="w-24 h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
        <div className="w-4 h-4 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>

      {/* Image Area */}
      <div className="w-full aspect-square bg-zinc-200 dark:bg-zinc-800" />

      {/* Actions */}
      <div className="p-3 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="w-6 h-6 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Likes Count */}
        <div className="w-20 h-3 rounded bg-zinc-200 dark:bg-zinc-800" />

        {/* Caption */}
        <div className="space-y-2">
          <div className="w-full h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="w-4/5 h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Timestamp */}
        <div className="w-14 h-2 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
