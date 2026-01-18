import { StyleSheet, View, Pressable } from 'react-native';
import { scale, scaleH, scaleV } from '@/utils';
import { Colors } from '@/constants';
import SparksIcon from '@icons/sparks.svg';
import TaskListIcon from '@icons/taskList.svg';
import { Typography } from '@/shared/components';
import { IssuePriority, IssueStatus } from '@/api';
import { FC } from 'react';
import { renderPriorityIcon } from '@/utils/renderPriorityIcon.tsx';
import { getStatusLabel, renderStatusIcon } from '@/utils/renderStatusIcon.tsx';

type IssueStatusesProps = {
  selectedPriority: IssuePriority;
  selectedStatus: IssueStatus;
  onPriorityChange: (priority: IssuePriority) => void;
  onStatusChange: (status: IssueStatus) => void;
};

const PRIORITIES: IssuePriority[] = ['low', 'medium', 'high'];
const STATUSES: IssueStatus[] = ['open', 'closed'];

const getPriorityLabel = (priority: IssuePriority): string => {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
};

export const IssueStatuses: FC<IssueStatusesProps> = ({
  selectedPriority,
  selectedStatus,
  onPriorityChange,
  onStatusChange,
}) => {
  return (
    <>
      <View style={styles.separator} />
      <View style={styles.iconContainer}>
        <SparksIcon />
        <Typography color={Colors.dark80} variant={'bodyRegular'}>
          Priority
        </Typography>
      </View>
      <View style={styles.statusContainer}>
        {PRIORITIES.map(priority => {
          const isActive = selectedPriority === priority;
          return (
            <Pressable
              key={priority}
              onPress={() => onPriorityChange(priority)}
              style={[
                styles.iconStatusContainer,
                isActive && styles.iconStatusContainerActive,
              ]}
            >
              {renderPriorityIcon(priority)}
              <Typography variant={'bodyBody2'}>
                {getPriorityLabel(priority)}
              </Typography>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.separator} />
      <View style={styles.iconContainer}>
        <TaskListIcon />
        <Typography color={Colors.dark80} variant={'bodyRegular'}>
          Status
        </Typography>
      </View>
      <View style={styles.statusContainer}>
        {STATUSES.map(status => {
          const isActive = selectedStatus === status;
          return (
            <Pressable
              key={status}
              onPress={() => onStatusChange(status)}
              style={[
                styles.iconStatusContainer,
                isActive && styles.iconStatusContainerActive,
              ]}
            >
              {renderStatusIcon(status)}
              <Typography variant={'bodyBody2'}>
                {getStatusLabel(status)}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  separator: {
    height: 1,
    marginVertical: scaleV(16),
    backgroundColor: Colors.gray40,
  },
  iconContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: scaleH(8),
  },
  iconStatusContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: scaleH(8),
    flexGrow: 1,
    paddingVertical: scaleV(7),
    borderRadius: scale(4),
  },
  iconStatusContainerActive: {
    backgroundColor: Colors.white,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: scaleV(8),
    padding: scale(4),
    borderRadius: scale(4),
    backgroundColor: Colors.gray60,
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
});
