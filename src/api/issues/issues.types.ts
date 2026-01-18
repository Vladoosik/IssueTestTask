export type IssueStatus = 'open' | 'closed';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  updatedAt: string;
}

export interface GetIssuesResponse {
  issues: Issue[];
}

export interface GetIssueByIdResponse {
  issue: Issue;
}

export interface UpdateIssueRequest {
  title?: string;
  description?: string;
  status?: IssueStatus;
  priority?: IssuePriority;
}

export interface UpdateIssueResponse {
  issue: Issue;
}

