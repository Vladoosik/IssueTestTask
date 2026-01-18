import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { AppNavParamList } from '@/types';
import { AppNavigatorName, Colors } from '@/constants';
import { ScreenContainer } from '@/shared/components/ScreenContainer.tsx';
import { DetailsHeader } from '@/features/issueDetails/components/DetailsHeader.tsx';
import { IssueStatuses } from '@/features/issueDetails/components/IssueStatuses.tsx';
import { Typography } from '@/shared/components';
import { IssueDescription } from '@/features/issueDetails/components/IssueDescription.tsx';
import { Button } from '@/shared/components/UI/Button.tsx';
import { scaleV } from '@/utils';
import { useIssueDetails } from '@/features/issueDetails/hooks';

type IssueDetailsRouteProp = RouteProp<
  AppNavParamList,
  typeof AppNavigatorName.IssueDetails
>;

type IssueDetailsScreenProps = NativeStackScreenProps<
  AppNavParamList,
  typeof AppNavigatorName.IssueDetails
>;

export const IssueDetailsScreen = ({
  navigation,
}: IssueDetailsScreenProps) => {
  const route = useRoute<IssueDetailsRouteProp>();
  const { issueId } = route.params;

  const {
    issue,
    isLoading,
    isError,
    selectedPriority,
    selectedStatus,
    hasChanges,
    isSaving,
    networkStatus,
    setSelectedPriority,
    setSelectedStatus,
    handleSave,
  } = useIssueDetails(issueId);

  const handleGoBack = () => {
    navigation.goBack();
  };

  if (isLoading) {
    return (
      <ScreenContainer style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.purple60} />
        </View>
      </ScreenContainer>
    );
  }

  if (isError || !issue) {
    return (
      <ScreenContainer style={styles.container}>
        <DetailsHeader onArrowPress={handleGoBack} issue={undefined} networkStatus="offline" />
        <View style={styles.centerContainer}>
          <Typography variant="bodyRegular" color={Colors.error}>
            Failed to load issue details
          </Typography>
        </View>
      </ScreenContainer>
    );
  }

  if (selectedPriority === null || selectedStatus === null) {
    return null;
  }

  return (
    <ScreenContainer containerStyle={styles.container} style={styles.content}>
      <View style={styles.scrollContent}>
        <DetailsHeader onArrowPress={handleGoBack} issue={issue} networkStatus={networkStatus} />
        <IssueStatuses
          selectedPriority={selectedPriority}
          selectedStatus={selectedStatus}
          onPriorityChange={setSelectedPriority}
          onStatusChange={setSelectedStatus}
        />
        <IssueDescription description={issue.description} />
      </View>
      {hasChanges && (
        <View style={styles.saveButtonContainer}>
          <Button
            title="Save"
            onPress={handleSave}
            isLoading={isSaving}
          />
        </View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonContainer: {
    paddingTop: scaleV(16),
    paddingBottom: scaleV(16),
    borderTopWidth: 1,
    borderTopColor: Colors.gray40,
  },
});
