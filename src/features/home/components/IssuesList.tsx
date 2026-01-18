import {
  FlatList,
  StyleSheet,
  View,
  ListRenderItem,
  Pressable,
} from 'react-native';
import { Colors } from '@/constants';
import { scale, scaleH, scaleV } from '@/utils';
import { SearchInput, Typography } from '@/shared/components';
import { FC, useCallback, useState, useMemo } from 'react';
import { IssueEmptyList } from '@/features/home/components/IssueEmptyList.tsx';
import { Issue } from '@/api';
import { IssueCard } from '@/features/home/components/IssueCard.tsx';

type IssuesListProps = {
  data: Issue[] | undefined;
  onCardPress: (issueId: string) => void;
};

type FilterType = 'all' | 'open' | 'closed';

const FILTER_OPTION: FilterType[] = ['all', 'open', 'closed'];

const getFilterLabel = (filter: FilterType): string => {
  if (filter === 'all') return 'All';
  if (filter === 'open') return 'Opened';
  return 'Closed';
};

export const IssuesList: FC<IssuesListProps> = ({ data, onCardPress }) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');

  const filteredData = useMemo(() => {
    if (!data) return undefined;
    
    if (selectedFilter === 'all') {
      return data;
    }
    
    return data.filter(issue => issue.status === selectedFilter);
  }, [data, selectedFilter]);

  const renderItem: ListRenderItem<Issue> = useCallback(
    ({ item }) => {
      return <IssueCard {...item} onCardPress={() => onCardPress(item.id)} />;
    },
    [onCardPress],
  );


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.sortContainer}>
        <Typography variant={'h2'}>Issues</Typography>
        <View style={styles.sortContent}>
          {FILTER_OPTION.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[
                  styles.filter,
                  isActive && styles.filterActive,
                ]}
              >
                <Typography variant={'bodyTab'}>
                  {getFilterLabel(filter)}
                </Typography>
              </Pressable>
            );
          })}
        </View>
        </View>
        <SearchInput />
      </View>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.contentContainerStyle}
        ListEmptyComponent={IssueEmptyList}
        renderItem={renderItem}
        data={filteredData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: scaleV(-16),
    paddingHorizontal: scaleV(16),
    paddingTop: scaleH(30),
    backgroundColor: Colors.white,
    flex: 1,
    borderTopLeftRadius: scaleV(16),
    borderTopRightRadius: scaleV(16),
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-between",
  },
  header: {
    gap: scaleH(16),
    marginBottom: scaleV(16),
  },
  sortContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: scale(160),
    padding: scale(4),
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: Colors.borderGray,
    backgroundColor: Colors.gray60,
  },
  list: {
    flex: 1,
    minHeight: 0,
  },
  filter: {
    paddingVertical: 7,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    borderRadius: scale(4),
  },
  filterActive: {
    backgroundColor: Colors.white,
  },
  contentContainerStyle: {
    gap: scaleV(12),
    paddingBottom: scaleV(16),
  },
});
