import { Issue } from '@/api';

export const getIssueStatusCounts = (issues?: Issue[]) =>
  issues?.reduce(
    (acc, issue) => {
      acc[issue.status] += 1;
      return acc;
    },
    { open: 0, closed: 0 }
  );