export const issuesKey = 'issues';
export const issueDetailsKey = 'issueDetails';

export const getIssuesQueryKey = () => [issuesKey] as const;

export const getIssueByIdQueryKey = (id: string) =>
  [issueDetailsKey, id] as const;

