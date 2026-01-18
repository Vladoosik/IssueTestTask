import { StyleSheet, View } from 'react-native';
import { scaleH, scaleV } from '@/utils';
import { Typography } from '@/shared/components';
import { FC } from 'react';
import { Colors } from '@/constants';

type IssueDescriptionProps = {
  description: string;
};

export const IssueDescription: FC<IssueDescriptionProps> = ({
  description,
}) => {
  return (
    <View style={styles.container}>
      <Typography variant={'subtitle1'}>Description</Typography>
      <Typography variant={'bodyLight'}>{description}</Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
    backgroundColor: Colors.gray60,
    paddingVertical: scaleV(24),
    flex: 1,
    gap: scaleV(16),
    marginHorizontal: scaleH(-16),
    paddingHorizontal: scaleH(16),
  },
});
