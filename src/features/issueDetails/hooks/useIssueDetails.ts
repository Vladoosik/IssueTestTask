import { useState, useEffect, useMemo } from 'react';
import { useUpdateIssueMutation, useIssueByIdQuery, IssuePriority, IssueStatus } from '@/api';
import { useNetInfo } from '@/hooks/useNetInfo';
import { NetworkStatus } from '@/shared/components/UI/BadgesStatuses';

export const useIssueDetails = (issueId: string | undefined) => {
  const { data, isLoading, isError } = useIssueByIdQuery(issueId);
  const updateMutation = useUpdateIssueMutation();
  const { isConnected } = useNetInfo();

  const [selectedPriority, setSelectedPriority] = useState<IssuePriority | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus | null>(null);

  useEffect(() => {
    if (data?.issue) {
      setSelectedPriority(data.issue.priority);
      setSelectedStatus(data.issue.status);
    }
  }, [data?.issue]);

  const hasChanges = useMemo(() => {
    if (!data?.issue || selectedPriority === null || selectedStatus === null) {
      return false;
    }
    return (
      data.issue.priority !== selectedPriority ||
      data.issue.status !== selectedStatus
    );
  }, [data?.issue, selectedPriority, selectedStatus]);

  const networkStatus = useMemo<NetworkStatus>(() => {
    if (isConnected === false) {
      return 'offline';
    }

    if (updateMutation.isPending || updateMutation.isError) {
      return 'pending';
    }

    return 'online';
  }, [isConnected, updateMutation.isPending, updateMutation.isError]);

  const handleSave = async () => {
    if (!data?.issue || !hasChanges || selectedPriority === null || selectedStatus === null) {
      return;
    }

    const updateData: { priority?: IssuePriority; status?: IssueStatus } = {};

    if (selectedPriority !== data.issue.priority) {
      updateData.priority = selectedPriority;
    }

    if (selectedStatus !== data.issue.status) {
      updateData.status = selectedStatus;
    }

    try {
      await updateMutation.mutateAsync({
        id: data.issue.id,
        data: updateData,
      });
    } catch (error) {
      console.error('Failed to update issue:', error);
    }
  };

  return {
    issue: data?.issue,
    isLoading,
    isError,
    selectedPriority,
    selectedStatus,
    hasChanges,
    isSaving: updateMutation.isPending,
    networkStatus,
    setSelectedPriority,
    setSelectedStatus,
    handleSave,
  };
};

