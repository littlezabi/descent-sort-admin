import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 10, // 10 minute
      // Refetch interval (in milliseconds) for background fetching
      refetchInterval: 1000 * 60 * 4, // 2 minutes
      retry: 2,
      refetchOnWindowFocus: false,
      retryDelay: 2000,
    },
    mutations: {
      // Default settings for mutations (e.g., retries)
      retry: 1,
    },
  },
});


export default queryClient;
