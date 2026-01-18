import { useState, useEffect } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

export interface UseNetInfoReturn {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  type: string | null;
  details: NetInfoState['details'] | null;
}

export function useNetInfo(): UseNetInfoReturn {
  const [netInfo, setNetInfo] = useState<NetInfoState | null>(null);

  useEffect(() => {
    NetInfo.fetch().then(setNetInfo);

    const unsubscribe = NetInfo.addEventListener(state => {
      setNetInfo(state);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return {
    isConnected: netInfo?.isConnected ?? null,
    isInternetReachable: netInfo?.isInternetReachable ?? null,
    type: netInfo?.type ?? null,
    details: netInfo?.details ?? null,
  };
}

