import { QueryClient } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';

onlineManager.setEventListener(setOnline => {
  return NetInfo.addEventListener(state => {
    setOnline(!!state.isConnected);
  });
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30000,
      gcTime: 5 * 60 * 1000,
      retry: (failureCount, error) => {
        if (error instanceof Error && error.name === 'AbortError') {
          return false;
        }
        return failureCount < 3;
      },
      retryDelay: attemptIndex => {
        return Math.min(1000 * 2 ** attemptIndex, 30000);
      },
      networkMode: 'online',
    },
    mutations: {
      retry: (failureCount, error) => {
        if (error instanceof Error && error.name === 'AbortError') {
          return false;
        }
        return failureCount < 2;
      },
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
      networkMode: 'online',
    },
  },
});

