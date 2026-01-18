import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppNavParamList } from '@/types';
import { AppNavigatorName } from '@/constants';
import { HomeScreen, IssueDetailsScreen } from '@/features';

const Stack = createNativeStackNavigator<AppNavParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={AppNavigatorName.HomeScreen}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={AppNavigatorName.HomeScreen}
        component={HomeScreen}
      />
      <Stack.Screen
        name={AppNavigatorName.IssueDetails}
        component={IssueDetailsScreen}
      />
    </Stack.Navigator>
  );
}

