'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Story } from '../types';
import { fetchStoriesApi } from '../services/api';

interface StoriesContextType {
  stories: Story[];
  loading: boolean;
  viewedStoryIds: Set<string>;
  activeStoryIndex: number | null;
  openStoryViewer: (storyId: string) => void;
  closeStoryViewer: () => void;
  markStoryAsViewed: (storyId: string) => void;
  nextStory: () => void;
  prevStory: () => void;
}

const StoriesContext = createContext<StoriesContextType | undefined>(undefined);

export const StoriesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewedStoryIds, setViewedStoryIds] = useState<Set<string>>(new Set());
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);

  // Fetch stories
  useEffect(() => {
    const loadStories = async () => {
      try {
        const data = await fetchStoriesApi();
        setStories(data);
      } catch (err) {
        console.error('Error loading stories', err);
      } finally {
        setLoading(false);
      }
    };
    loadStories();
  }, []);

  // Load viewed stories from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem('viewed-stories');
    if (saved) {
      try {
        const ids = JSON.parse(saved) as string[];
        setViewedStoryIds(new Set(ids));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const markStoryAsViewed = (storyId: string) => {
    setViewedStoryIds((prev) => {
      const next = new Set(prev);
      if (!next.has(storyId)) {
        next.add(storyId);
        sessionStorage.setItem('viewed-stories', JSON.stringify(Array.from(next)));
      }
      return next;
    });
  };

  const openStoryViewer = (storyId: string) => {
    const idx = stories.findIndex((s) => s.id === storyId);
    if (idx !== -1) {
      setActiveStoryIndex(idx);
      markStoryAsViewed(storyId);
    }
  };

  const closeStoryViewer = () => {
    setActiveStoryIndex(null);
  };

  const nextStory = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex < stories.length - 1) {
      const nextIndex = activeStoryIndex + 1;
      setActiveStoryIndex(nextIndex);
      markStoryAsViewed(stories[nextIndex].id);
    } else {
      closeStoryViewer();
    }
  };

  const prevStory = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex > 0) {
      const prevIndex = activeStoryIndex - 1;
      setActiveStoryIndex(prevIndex);
      markStoryAsViewed(stories[prevIndex].id);
    }
  };

  return (
    <StoriesContext.Provider
      value={{
        stories,
        loading,
        viewedStoryIds,
        activeStoryIndex,
        openStoryViewer,
        closeStoryViewer,
        markStoryAsViewed,
        nextStory,
        prevStory,
      }}
    >
      {children}
    </StoriesContext.Provider>
  );
};

export const useStories = () => {
  const context = useContext(StoriesContext);
  if (!context) throw new Error('useStories must be used within a StoriesProvider');
  return context;
};
export default StoriesContext;
