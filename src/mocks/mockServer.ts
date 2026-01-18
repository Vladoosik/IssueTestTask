import { mockIssues } from './mockData';
import {
  GetIssueByIdResponse,
  GetIssuesResponse,
  Issue,
  UpdateIssueRequest,
  UpdateIssueResponse,
} from '@/api/issues/issues.types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const simulateNetworkDelay = async () => {
  await delay(300);
};

export const mockServer = {
  getIssues: async (): Promise<GetIssuesResponse> => {
    await simulateNetworkDelay();
    return {
      issues: [...mockIssues],
    };
  },

  getIssueById: async (id: string): Promise<GetIssueByIdResponse> => {
    await simulateNetworkDelay();
    const issue = mockIssues.find(issue => issue.id === id);

    if (!issue) {
      throw new Error('Issue not found');
    }

    return {
      issue,
    };
  },

  updateIssue: async (
    id: string,
    data: UpdateIssueRequest,
  ): Promise<UpdateIssueResponse> => {
    await simulateNetworkDelay();
    const issueIndex = mockIssues.findIndex(issue => issue.id === id);

    if (issueIndex === -1) {
      throw new Error('Issue not found');
    }

    const updatedIssue: Issue = {
      ...mockIssues[issueIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    mockIssues[issueIndex] = updatedIssue;

    return {
      issue: updatedIssue,
    };
  },
};

