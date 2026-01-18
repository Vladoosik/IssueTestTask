import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer } from '@/shared/components/ScreenContainer.tsx';
import {
  IssuesHeader,
} from '@/features/home/components/IssuesHeader.tsx';
import { IssuesList } from '@/features/home/components/IssuesList.tsx';
import { scaleH } from '@/utils';
import { useIssuesQuery } from '@/api';
import { AppNavParamList } from '@/types';
import { AppNavigatorName } from '@/constants';

type HomeScreenProps = NativeStackScreenProps<
  AppNavParamList,
  typeof AppNavigatorName.HomeScreen
>;

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { data, isLoading } = useIssuesQuery();

  const handleCardPress = (issueId: string) => {
    navigation.navigate(AppNavigatorName.IssueDetails, { issueId });
  };

  return (
    <ScreenContainer paddingBottomEnabled={false} style={styles.container}>
      <View style={styles.headerContainer}>
        <IssuesHeader issues={data?.issues} isLoading={isLoading} />
      </View>
      <View style={styles.listContainer}>
        <IssuesList data={data?.issues} onCardPress={handleCardPress} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    marginBottom: scaleH(24),
  },
  listContainer: {
    flex: 1,
  },
});

