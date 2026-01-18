import {
  GetIssueByIdResponse,
  GetIssuesResponse,
  UpdateIssueRequest,
  UpdateIssueResponse,
} from './issues.types';
import { mockServer } from '@/mocks/mockServer';

const API_BASE_URL = '/api';
const USE_MOCK_SERVER = __DEV__;

class AbortControllerManager {
  private controllers: Map<string, AbortController> = new Map();

  getController(key: string): AbortController {
    this.cancel(key);

    const controller = new AbortController();
    this.controllers.set(key, controller);
    return controller;
  }

  cancel(key: string): void {
    const controller = this.controllers.get(key);
    if (controller) {
      controller.abort();
      this.controllers.delete(key);
    }
  }

  cancelAll(): void {
    this.controllers.forEach(controller => controller.abort());
    this.controllers.clear();
  }
}

const abortManager = new AbortControllerManager();

const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000,
): Promise<T> => {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;

      if (error instanceof Error && error.name === 'AbortError') {
        throw error;
      }

      if (attempt === maxRetries) {
        break;
      }

      const delay = baseDelay * Math.pow(2, attempt);
      await new Promise<void>(resolve => setTimeout(() => resolve(), delay));
    }
  }

  throw lastError || new Error('Unknown error');
};

const fetchWithRetry = async <T>(
  url: string,
  options: RequestInit = {},
  requestKey: string,
): Promise<T> => {
  const controller = abortManager.getController(requestKey);

  return retryWithBackoff(async () => {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  });
};

export const issuesApi = {
  getIssues: async (): Promise<GetIssuesResponse> => {
    if (USE_MOCK_SERVER) {
      return mockServer.getIssues();
    }

    const requestKey = 'getIssues';
    return fetchWithRetry<GetIssuesResponse>(
      `${API_BASE_URL}/issues`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      },
      requestKey,
    );
  },

  getIssueById: async (id: string): Promise<GetIssueByIdResponse> => {
    if (USE_MOCK_SERVER) {
      return mockServer.getIssueById(id);
    }

    const requestKey = `getIssueById-${id}`;
    return fetchWithRetry<GetIssueByIdResponse>(
      `${API_BASE_URL}/issues/${id}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      },
      requestKey,
    );
  },

  updateIssue: async (
    id: string,
    data: UpdateIssueRequest,
  ): Promise<UpdateIssueResponse> => {
    if (USE_MOCK_SERVER) {
      return mockServer.updateIssue(id, data);
    }

    const requestKey = `updateIssue-${id}`;
    return fetchWithRetry<UpdateIssueResponse>(
      `${API_BASE_URL}/issues/${id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      },
      requestKey,
    );
  },

  cancelRequest: (key: string) => {
    abortManager.cancel(key);
  },

  cancelAllRequests: () => {
    abortManager.cancelAll();
  },
};

