import OpenStatusIcon from '@icons/openStatus.svg';
import CLoseStatusIcon from '@icons/closeStatus.svg';
import { IssueStatus } from '@/api';

const STATUS_ICONS: Record<IssueStatus, typeof OpenStatusIcon> = {
  open: OpenStatusIcon,
  closed: CLoseStatusIcon,
};

const STATUS_LABELS: Record<IssueStatus, string> = {
  open: 'Opened',
  closed: 'Closed',
};

export const renderStatusIcon = (status: IssueStatus) => {
  const IconComponent = STATUS_ICONS[status];
  return <IconComponent width={20} height={20} />;
};

export const getStatusLabel = (status: IssueStatus): string => {
  return STATUS_LABELS[status];
};

