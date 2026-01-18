import HighPriorityIcon from '@icons/priorityUp.svg';
import MediumPriorityIcon from '@icons/priorityMedium.svg';
import LowPriorityIcon from '@icons/priorityDown.svg';
import { IssuePriority } from '@/api';

const PRIORITY_ICONS: Record<IssuePriority, typeof HighPriorityIcon> = {
  high: HighPriorityIcon,
  medium: MediumPriorityIcon,
  low: LowPriorityIcon,
};

export const renderPriorityIcon = (priority: IssuePriority) => {
  const IconComponent = PRIORITY_ICONS[priority];
  return <IconComponent />;
};