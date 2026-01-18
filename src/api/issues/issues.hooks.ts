import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { issuesApi } from '@/api';
import {
  getIssuesQueryKey,
  getIssueByIdQueryKey,
} from '@/api';
import {
  GetIssuesResponse,
  GetIssueByIdResponse,
  UpdateIssueRequest,
  UpdateIssueResponse,
} from '@/api';
import { issuesStorage } from '@/utils/issuesStorage';
import NetInfo from '@react-native-community/netinfo';

const isOnline = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();
  return state.isConnected === true;
};

export const useIssuesQuery = () => {
  return useQuery<GetIssuesResponse>({
    queryKey: getIssuesQueryKey(),
    queryFn: async () => {
      const online = await isOnline();
      
      if (online) {
        const response = await issuesApi.getIssues();
        await issuesStorage.saveIssues(response.issues);
        return response;
      } else {
        const storedIssues = await issuesStorage.getIssues();
        if (storedIssues) {
          return { issues: storedIssues };
        }
        throw new Error('No cached data available');
      }
    },
    gcTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error instanceof Error && error.name === 'AbortError') {
        return false;
      }
      return failureCount < 3;
    },
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useIssueByIdQuery = (id: string | undefined) => {
  return useQuery<GetIssueByIdResponse>({
    queryKey: getIssueByIdQueryKey(id || ''),
    queryFn: async () => {
      if (!id) throw new Error('Issue ID is required');
      
      const online = await isOnline();
      
      if (online) {
        const response = await issuesApi.getIssueById(id);
        await issuesStorage.saveIssue(response.issue);
        return response;
      } else {
        const storedIssue = await issuesStorage.getIssueById(id);
        if (storedIssue) {
          return { issue: storedIssue };
        }
        throw new Error('No cached data available');
      }
    },
    enabled: !!id,
    staleTime: 30000,
    gcTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error instanceof Error && error.name === 'AbortError') {
        return false;
      }
      return failureCount < 3;
    },
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useUpdateIssueMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<UpdateIssueResponse, Error, { id: string; data: UpdateIssueRequest }>({
    mutationFn: async ({ id, data }) => {
      const online = await isOnline();
      
      if (online) {
        const response = await issuesApi.updateIssue(id, data);
        await issuesStorage.saveIssue(response.issue);
        await issuesStorage.updateIssueInList(response.issue);
        return response;
      } else {
        const storedIssue = await issuesStorage.getIssueById(id);
        if (!storedIssue) {
          throw new Error('Issue not found in cache');
        }
        
        const updatedIssue = {
          ...storedIssue,
          ...data,
          updatedAt: new Date().toISOString(),
        };
        
        await issuesStorage.saveIssue(updatedIssue);
        await issuesStorage.updateIssueInList(updatedIssue);
        
        return { issue: updatedIssue };
      }
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: getIssuesQueryKey() });
      
      queryClient.setQueryData<GetIssueByIdResponse>(
        getIssueByIdQueryKey(variables.id),
        { issue: data.issue },
      );
      
      queryClient.invalidateQueries({
        queryKey: getIssueByIdQueryKey(variables.id),
      });
    },
    retry: (failureCount, error) => {
      if (error instanceof Error && error.name === 'AbortError') {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
};

