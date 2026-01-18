import { StyleSheet, View } from 'react-native';
import { scale, scaleH } from '@/utils';
import { Colors } from '@/constants';
import { FC, useMemo } from 'react';
import { Issue } from '@/api';
import { getIssueStatusCounts } from '@/features/home/utils';

type IssueIndicatorProps = {
  issues?: Issue[];
  isLoading?: boolean;
};

export const IssueIndicator: FC<IssueIndicatorProps> = ({
  issues,
  isLoading,
}) => {
  const { openedFlex, closedFlex, hasBothBars } = useMemo(() => {
    if (!issues || issues.length === 0) {
      return { openedFlex: 0, closedFlex: 0, hasBothBars: false };
    }

    const counts = getIssueStatusCounts(issues);
    if (!counts) {
      return { openedFlex: 0, closedFlex: 0, hasBothBars: false };
    }

    const total = counts.open + counts.closed;

    if (total === 0) {
      return { openedFlex: 0, closedFlex: 0, hasBothBars: false };
    }

    const openedPercentage = (counts.open / total) * 100;
    const closedPercentage = (counts.closed / total) * 100;

    return {
      openedFlex: openedPercentage,
      closedFlex: closedPercentage,
      hasBothBars: counts.open > 0 && counts.closed > 0,
    };
  }, [issues]);

  if (isLoading) {
    return <View style={styles.loadingIndicator} />;
  }

  return (
    <View style={styles.container}>
      {closedFlex > 0 && (
        <View
          key="closed"
          style={[
            styles.bar,
            styles.closedBar,
            { flex: closedFlex / 100 },
            hasBothBars && styles.closedBarWithGap,
          ]}
        />
      )}
      {openedFlex > 0 && (
        <View
          key="opened"
          style={[
            styles.bar,
            styles.openedBar,
            { flex: openedFlex / 100 },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: scaleH(16),
    width: '100%',
    height: scaleH(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  loadingIndicator: {
    marginVertical: scaleH(16),
    width: '100%',
    height: scaleH(8),
    backgroundColor: Colors.gray40,
    borderRadius: scale(12),
  },
  bar: {
    height: '100%',
    borderRadius: scale(12),
    minWidth: 0,
  },
  closedBarWithGap: {
    marginRight: 2,
  },
  openedBar: {
    backgroundColor: Colors.purple60,
  },
  closedBar: {
    backgroundColor: Colors.green80,
  },
});

