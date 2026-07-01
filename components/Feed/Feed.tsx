'use client';

import React, { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { useFeed } from '../../context/FeedContext';
import PostCard from './PostCard';
import PostSkeleton from '../Skeleton/PostSkeleton';

export default function Feed() {
  const { posts, loading, loadingMore, hasMore, loadMore } = useFeed();
  const { ref, inView } = useInView({
    threshold: 0.1,
    rootMargin: '300px', // Fetch posts 300px before the user reaches the bottom
  });

  useEffect(() => {
    if (inView && hasMore && !loadingMore && !loading) {
      loadMore();
    }
  }, [inView, hasMore, loadingMore, loading, loadMore]);

  if (loading) {
    return (
      <div className="w-full py-4 space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-zinc-500 dark:text-zinc-400">No posts available.</span>
      </div>
    );
  }

  return (
    <div className="w-full py-4 max-w-lg mx-auto">
      {/* Feed list */}
      <div className="flex flex-col">
        {posts.map((post, idx) => (
          <PostCard key={post.id} post={post} priority={idx === 0} />
        ))}
      </div>

      {/* Infinite Scroll Trigger */}
      {hasMore && (
        <div ref={ref} className="w-full py-6 flex justify-center">
          {loadingMore && <PostSkeleton />}
        </div>
      )}

      {/* Footer / End of feed message */}
      {!hasMore && posts.length > 0 && (
        <div className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400 border-t border-zinc-200 dark:border-zinc-800">
          You're all caught up! 🎉
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">You have seen all available posts.</p>
        </div>
      )}
    </div>
  );
}
