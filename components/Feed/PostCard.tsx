'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post } from '../../types';
import { useFeed } from '../../context/FeedContext';

interface PostCardProps {
  post: Post;
  priority?: boolean;
}

export default function PostCard({ post, priority = false }: PostCardProps) {
  const { toggleLike, toggleBookmark } = useFeed();
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const lastTapRef = useRef<number>(0);

  // Double tap to like gesture
  const handleImageTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    
    if (now - lastTapRef.current < DOUBLE_PRESS_DELAY) {
      if (!post.isLiked) {
        toggleLike(post.id);
      }
      setShowHeartAnim(true);
      setTimeout(() => setShowHeartAnim(false), 800);
    }
    lastTapRef.current = now;
  };

  // Share action with navigator.share and fallback
  const handleShare = async () => {
    if (typeof window !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Post by ${post.user.username}`,
          text: post.caption,
          url: window.location.href,
        });
      } catch (e) {
        console.error('Error sharing:', e);
      }
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/posts/${post.id}`);
      alert('Post link copied to clipboard!');
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-none md:rounded-lg mb-6 overflow-hidden transition-all duration-200">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3 border-b border-zinc-100 dark:border-zinc-900">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800">
            <Image
              src={post.user.avatar}
              alt={`${post.user.username}'s avatar`}
              fill
              sizes="32px"
              className="object-cover"
              unoptimized
            />
          </div>
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer">
            {post.user.username}
          </span>
        </div>
        <button 
          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 p-1"
          aria-label="Post settings"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image View */}
      <div
        onClick={handleImageTap}
        className="relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 cursor-pointer select-none"
        style={{ aspectRatio: `${post.imageWidth} / ${post.imageHeight}` }}
      >
        <Image
          src={post.imageUrl}
          alt={post.caption || "Instagram Post"}
          fill
          sizes="(max-width: 640px) 100vw, 512px"
          onLoad={() => setIsImageLoaded(true)}
          priority={priority}
          className={`object-cover transition-opacity duration-500 ease-in-out ${
            isImageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          unoptimized
        />

        {/* Double-tap Floating Heart Animation */}
        <AnimatePresence>
          {showHeartAnim && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 0.9, 1], opacity: [0, 1, 1, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            >
              <Heart className="w-24 h-24 text-white fill-white drop-shadow-[0_10px_20px_rgba(239,68,68,0.4)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions Panel */}
      <div className="p-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            {/* Like Button */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => toggleLike(post.id)}
              className={`p-0.5 transition-colors ${
                post.isLiked
                  ? 'text-red-500 fill-red-500'
                  : 'text-zinc-800 dark:text-zinc-200 hover:text-zinc-500'
              }`}
              aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
            >
              <Heart className="w-6 h-6" />
            </motion.button>

            {/* Comment Button */}
            <button
              className="p-0.5 text-zinc-800 dark:text-zinc-200 hover:text-zinc-500 transition-colors"
              aria-label="Comment on post"
            >
              <MessageCircle className="w-6 h-6" />
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-0.5 text-zinc-800 dark:text-zinc-200 hover:text-zinc-500 transition-colors"
              aria-label="Share post"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>

          {/* Bookmark Button */}
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => toggleBookmark(post.id)}
            className={`p-0.5 transition-colors ${
              post.isBookmarked
                ? 'text-yellow-500 fill-yellow-500 dark:text-yellow-400 dark:fill-yellow-400'
                : 'text-zinc-800 dark:text-zinc-200 hover:text-zinc-500'
            }`}
            aria-label={post.isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
          >
            <Bookmark className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Likes Count */}
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {post.likesCount.toLocaleString()} likes
        </div>

        {/* Caption */}
        <div className="text-sm text-zinc-900 dark:text-zinc-100 space-x-1.5 leading-relaxed">
          <span className="font-semibold">{post.user.username}</span>
          <span>{post.caption}</span>
        </div>

        {/* Comments Preview */}
        {post.comments && post.comments.length > 0 && (
          <div className="space-y-1 text-sm">
            <button 
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 text-xs"
              aria-label="View comments details"
            >
              View all {post.commentsCount} comments
            </button>
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="flex gap-2">
                <span className="font-semibold">{comment.username}</span>
                <span className="text-zinc-700 dark:text-zinc-300">{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          {post.createdAt}
        </div>
      </div>
    </div>
  );
}
