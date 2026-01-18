import { Issue } from '@/api/issues/issues.types';

export const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Fix login button not working',
    description: 'The login button on the home screen is not responding to clicks. Users cannot log in to the application.',
    status: 'open',
    priority: 'high',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Add dark mode support',
    description: 'Implement dark mode theme for better user experience in low-light conditions.',
    status: 'open',
    priority: 'medium',
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '3',
    title: 'Optimize image loading',
    description: 'Images are loading slowly. Need to implement lazy loading and image optimization.',
    status: 'open',
    priority: 'low',
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: '4',
    title: 'Fix memory leak in dashboard',
    description: 'Dashboard component is causing memory leaks after multiple navigations. Need to properly clean up subscriptions.',
    status: 'closed',
    priority: 'high',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '5',
    title: 'Update user profile page',
    description: 'Redesign user profile page with new UI components and improved UX.',
    status: 'open',
    priority: 'medium',
    updatedAt: new Date(Date.now() - 10800000).toISOString(),
  },
];

