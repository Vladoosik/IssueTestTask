import { StyleSheet, View } from 'react-native';
import { getFormattedDate, scale, scaleH, scaleV } from '@/utils';
import { FC } from 'react';
import { Typography } from '@/shared/components';
import { Colors } from '@/constants';
import { Issue } from '@/api';
import { getIssueStatusCounts } from '@/features/home/utils';
import { IssueIndicator } from '@/features/home/components/IssueIndicator.tsx';

type HomeHederProps = {
  issues?: Issue[];
  isLoading?: boolean;
};

export const IssuesHeader: FC<HomeHederProps> = ({ issues, isLoading }) => {
  return (
    <View>
      <View style={styles.dateContainer}>
        <Typography variant={'subtitle2'}>Issues</Typography>
        <Typography variant={'bodyRegular'} color={Colors.dark80}>
          {getFormattedDate(new Date(), 'default')}
        </Typography>
      </View>
      <Typography style={styles.title} variant={'display1'}>
        {issues?.length || 'N/A'}
      </Typography>
      <IssueIndicator issues={issues} isLoading={isLoading} />
        <View style={styles.statusContainer}>
          <View style={styles.statusCard}>
            <Typography variant={'bodyBody2'} color={Colors.dark80}>Closed</Typography>
            <View style={styles.statusCountBox}>
              <Typography variant={'subtitle1'}>{getIssueStatusCounts(issues)?.closed ?? 0}</Typography>
              <View style={styles.closeColor} />
            </View>
          </View>
          <View style={styles.statusCard}>
            <Typography variant={'bodyBody2'} color={Colors.dark80}>Opened</Typography>
            <View style={styles.statusCountBox}>
              <Typography variant={'subtitle1'}>{getIssueStatusCounts(issues)?.open  ?? 0}</Typography>
              <View style={styles.openColor} />
            </View>
          </View>
        </View>
      </View>
    );
  };

const styles = StyleSheet.create({
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    marginTop: 7,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: scaleH(10),
  },
  statusCard: {
    borderRadius: scale(8),
    backgroundColor: Colors.white,
    flexGrow: 1,
    padding: 12,
    gap: scaleH(8),
  },
  statusCountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleV(8),
  },
  closeColor: {
    width: scaleH(8),
    height: scaleH(8),
    borderRadius: '50%',
    backgroundColor: Colors.green80,
  },
  openColor: {
    width: scaleH(8),
    height: scaleH(8),
    borderRadius: '50%',
    backgroundColor: Colors.purple60,
  }
});
