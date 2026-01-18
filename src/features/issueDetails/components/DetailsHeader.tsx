import { Pressable, StyleSheet, View } from 'react-native';
import { getFormattedDate, scaleH, scaleV } from '@/utils';
import ArrowLeftIcon from '@icons/arrowLeft.svg';
import ClockIcon from '@icons/clock.svg';
import { Typography } from '@/shared/components';
import { Issue } from '@/api';
import { FC } from 'react';
import { Colors } from '@/constants';
import { BadgesStatuses, NetworkStatus } from '@/shared/components/UI/BadgesStatuses.tsx';

type DetailsHeaderProps = {
  onArrowPress: () => void;
  issue?: Issue;
  networkStatus: NetworkStatus;
};

export const DetailsHeader: FC<DetailsHeaderProps> = ({
  onArrowPress,
  issue,
  networkStatus,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.navigationContainer}>
        <Pressable onPress={onArrowPress} style={styles.iconContainer}>
          <ArrowLeftIcon />
          <Typography color={Colors.purple60} variant={'bodyRegular'}>
            Go Back
          </Typography>
        </Pressable>
        <BadgesStatuses networkStatus={networkStatus} />
      </View>
      <Typography variant={'h1'}>{issue?.title}</Typography>
      <View style={styles.iconContainer}>
        <ClockIcon />
        <Typography color={Colors.dark80} variant={'bodyRegular'}>
          Last Updated:
        </Typography>
        <Typography color={Colors.dark100} variant={'bodyRegular'}>
          {getFormattedDate(issue?.updatedAt, 'fullTime')}
        </Typography>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: scaleV(12),
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: "center",
    flexDirection: 'row',
    gap: scaleH(8),
  },
});
