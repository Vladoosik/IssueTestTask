import { StyleSheet, View } from 'react-native';
import PageSearchIcon from '@icons/pageSearch.svg';
import { Colors } from '@/constants';
import { Typography } from '@/shared/components';
import { scaleH } from '@/utils';

export const IssueEmptyList = () => (
  <View style={styles.container}>
    <PageSearchIcon width={48} height={48} color={Colors.dark30} />
    <View style={styles.textContainer}>
      <Typography color={Colors.dark100} variant={'subtitle1'}>No issues yet</Typography>
      <Typography color={Colors.dark80} center variant={'bodyBody2'}>
        You’re all set — there are no open or closed issues right now. New
        issues will appear here as soon as they’re created.
      </Typography>
    </View>
  </View>
);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleH(12),
  },
  textContainer: {
    gap: scaleH(4),
  },
});
