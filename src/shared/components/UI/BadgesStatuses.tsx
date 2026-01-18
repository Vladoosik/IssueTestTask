import { StyleSheet, View } from 'react-native';
import { scaleH, scaleV } from '@/utils';
import { Colors } from '@/constants';
import { FC, useMemo } from 'react';
import { Typography } from '@/shared/components';

export type NetworkStatus = 'pending' | 'online' | 'offline';

type BadgesStatusesProps = {
  networkStatus: NetworkStatus;
};

const STATUS_CONFIG: Record<
  NetworkStatus,
  { label: string; backgroundColor: string; textColor: string }
> = {
  pending: {
    label: 'Pending Sync',
    backgroundColor: Colors.orange8,
    textColor: Colors.orange100,
  },
  offline: {
    label: 'Offline Mode',
    backgroundColor: Colors.gray60,
    textColor: Colors.dark100,
  },
  online: {
    label: 'Synchronized',
    backgroundColor: Colors.green12,
    textColor: Colors.green100,
  },
};

export const BadgesStatuses: FC<BadgesStatusesProps> = ({ networkStatus }) => {
  const config = useMemo(() => STATUS_CONFIG[networkStatus], [networkStatus]);

  return (
    <View
      style={[styles.container, { backgroundColor: config.backgroundColor }]}
    >
      <Typography variant={'bodyRegular'} color={config.textColor}>
        {config.label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleH(12),
    paddingVertical: scaleV(2),
    borderRadius: 20,
  },
});
