import { RootNavigatorName, AppNavigatorName } from '@/constants';

export type RootNavParamList = {
  [RootNavigatorName.AppNavigator]: undefined;
};

export type AppNavParamList = {
  [AppNavigatorName.HomeScreen]: undefined;
  [AppNavigatorName.IssueDetails]: { issueId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootNavParamList {}
  }
}

