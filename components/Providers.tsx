'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UIProvider } from '../context/UIContext';
import { StoriesProvider } from '../context/StoriesContext';
import { FeedProvider } from '../context/FeedContext';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60 * 5, // 5 minutes
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <UIProvider>
        <StoriesProvider>
          <FeedProvider>{children}</FeedProvider>
        </StoriesProvider>
      </UIProvider>
    </QueryClientProvider>
  );
}
