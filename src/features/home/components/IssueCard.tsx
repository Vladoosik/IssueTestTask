import { FC } from 'react';
import { Issue, IssuePriority } from '@/api';
import { Pressable, StyleSheet, View } from 'react-native';
import { getFormattedDate, scale, scaleV } from '@/utils';
import { Colors } from '@/constants';
import ClockIcon from '@icons/clock.svg';
import { Typography } from '@/shared/components';
import { renderPriorityIcon } from '@/utils/renderPriorityIcon.tsx';
import { renderStatusIcon, getStatusLabel } from '@/utils/renderStatusIcon.tsx';

type IssueCardProps = Issue & {
  onCardPress: () => void;
};

const getPriorityLabel = (priority: IssuePriority): string => {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
};

export const IssueCard: FC<IssueCardProps> = ({
  onCardPress,
  status,
  priority,
  title,
  description,
  updatedAt,
}) => {
  return (
    <Pressable onPress={onCardPress} style={styles.container}>
      <View style={styles.cardHeader}>
        <View style={styles.statusContainer}>
          {renderStatusIcon(status)}
          <Typography variant={'bodyRegular'}>
            {getStatusLabel(status)}
          </Typography>
        </View>
        <View style={styles.statusContainer}>
          {renderPriorityIcon(priority)}
          <Typography style={styles.priority} variant={'bodyBody2'}>
            {getPriorityLabel(priority)}
          </Typography>
        </View>
      </View>
      <View style={styles.separator} />
      <View style={styles.textContainer}>
        <Typography variant={'subtitle2'}>{title}</Typography>
        <Typography
          numberOfLines={2}
          color={Colors.dark80}
          variant={'bodyBody2'}
        >
          {description}
        </Typography>
      </View>
      <View style={styles.updateContainer}>
        <ClockIcon />
        <Typography color={Colors.dark80} variant={'bodyBody2'}>
          Updated at: {getFormattedDate(updatedAt, 'fullTime')}
        </Typography>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: scale(16),
    borderRadius: scaleV(12),
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleV(8),
  },
  priority: {
    textTransform: 'capitalize',
  },
  separator: {
    marginVertical: scaleV(12),
    height: 1,
    backgroundColor: Colors.gray40,
  },
  updateContainer: {
    marginTop: scaleV(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleV(8),
  },
  textContainer: {
    gap: scaleV(8),
  },
});
