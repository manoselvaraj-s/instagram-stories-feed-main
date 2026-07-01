'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post } from '../types';
import { fetchPostsApi } from '../services/api';

interface FeedContextType {
  posts: Post[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
}

const FeedContext = createContext<FeedContextType | undefined>(undefined);

export const FeedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // Load liked/bookmarked statuses from localStorage, then trigger initial load
  useEffect(() => {
    const savedLikes = localStorage.getItem('feed-liked-posts');
    const savedBookmarks = localStorage.getItem('feed-bookmarked-posts');
    let initialLikes = new Set<string>();
    let initialBookmarks = new Set<string>();

    if (savedLikes) {
      try {
        initialLikes = new Set(JSON.parse(savedLikes));
        setLikedIds(initialLikes);
      } catch (e) {
        console.error(e);
      }
    }
    if (savedBookmarks) {
      try {
        initialBookmarks = new Set(JSON.parse(savedBookmarks));
        setBookmarkedIds(initialBookmarks);
      } catch (e) {
        console.error(e);
      }
    }

    const loadInitial = async () => {
      try {
        const data = await fetchPostsApi(1);
        const processed = data.map((p) => ({
          ...p,
          isLiked: initialLikes.has(p.id),
          isBookmarked: initialBookmarks.has(p.id),
          likesCount: initialLikes.has(p.id) ? p.likesCount + 1 : p.likesCount,
        }));
        setPosts(processed);
        setPage(2);
      } catch (err) {
        console.error('Error fetching initial feed:', err);
      } finally {
        setLoading(false);
      }
    };

    loadInitial();
  }, []);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const nextPosts = await fetchPostsApi(page);
      if (nextPosts.length === 0) {
        setHasMore(false);
        return;
      }

      const processed = nextPosts.map((p) => ({
        ...p,
        isLiked: likedIds.has(p.id),
        isBookmarked: bookmarkedIds.has(p.id),
        likesCount: likedIds.has(p.id) ? p.likesCount + 1 : p.likesCount,
      }));

      setPosts((prev) => {
        const updated = [...prev, ...processed];
        if (updated.length >= 100) {
          setHasMore(false);
        }
        return updated;
      });

      setPage((prev) => prev + 1);
    } catch (err) {
      console.error('Error loading more posts:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const nextIsLiked = !post.isLiked;
          const nextLikesCount = nextIsLiked ? post.likesCount + 1 : post.likesCount - 1;

          setLikedIds((prevSet) => {
            const newSet = new Set(prevSet);
            if (nextIsLiked) newSet.add(postId);
            else newSet.delete(postId);
            localStorage.setItem('feed-liked-posts', JSON.stringify(Array.from(newSet)));
            return newSet;
          });

          return {
            ...post,
            isLiked: nextIsLiked,
            likesCount: nextLikesCount,
          };
        }
        return post;
      })
    );
  };

  const toggleBookmark = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const nextIsBookmarked = !post.isBookmarked;

          setBookmarkedIds((prevSet) => {
            const newSet = new Set(prevSet);
            if (nextIsBookmarked) newSet.add(postId);
            else newSet.delete(postId);
            localStorage.setItem('feed-bookmarked-posts', JSON.stringify(Array.from(newSet)));
            return newSet;
          });

          return {
            ...post,
            isBookmarked: nextIsBookmarked,
          };
        }
        return post;
      })
    );
  };

  return (
    <FeedContext.Provider
      value={{
        posts,
        loading,
        loadingMore,
        hasMore,
        loadMore,
        toggleLike,
        toggleBookmark,
      }}
    >
      {children}
    </FeedContext.Provider>
  );
};

export const useFeed = () => {
  const context = useContext(FeedContext);
  if (!context) throw new Error('useFeed must be used within a FeedProvider');
  return context;
};
export default FeedContext;
