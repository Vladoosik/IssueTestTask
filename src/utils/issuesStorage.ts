import { Storage } from './storage';
import { Issue, GetIssuesResponse, GetIssueByIdResponse } from '@/api/issues/issues.types';

const STORAGE_KEYS = {
  ISSUES: '@issues:list',
  ISSUE_PREFIX: '@issues:',
} as const;

export const issuesStorage = {
  async getIssues(): Promise<Issue[] | null> {
    const data = await Storage.getItem<GetIssuesResponse>(STORAGE_KEYS.ISSUES);
    return data?.issues || null;
  },

  async saveIssues(issues: Issue[]): Promise<boolean> {
    return Storage.setItem<GetIssuesResponse>(STORAGE_KEYS.ISSUES, { issues });
  },

  async getIssueById(id: string): Promise<Issue | null> {
    const data = await Storage.getItem<GetIssueByIdResponse>(
      `${STORAGE_KEYS.ISSUE_PREFIX}${id}`,
    );
    return data?.issue || null;
  },

  async saveIssue(issue: Issue): Promise<boolean> {
    return Storage.setItem<GetIssueByIdResponse>(
      `${STORAGE_KEYS.ISSUE_PREFIX}${issue.id}`,
      { issue },
    );
  },

  async updateIssueInList(updatedIssue: Issue): Promise<boolean> {
    const issues = await this.getIssues();
    if (!issues) {
      return false;
    }

    const index = issues.findIndex(issue => issue.id === updatedIssue.id);
    if (index === -1) {
      return false;
    }

    issues[index] = updatedIssue;
    return this.saveIssues(issues);
  },
};

