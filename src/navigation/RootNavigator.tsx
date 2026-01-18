import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootNavParamList } from '@/types';
import { RootNavigatorName } from '@/constants';
import { AppNavigator } from './nestedNavigators/AppNavigator';
import { navigationRef } from './navigationRef';
import { appTheme } from '@/shared/themes/appTheme.ts';

const Stack = createNativeStackNavigator<RootNavParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer theme={appTheme} ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={RootNavigatorName.AppNavigator}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name={RootNavigatorName.AppNavigator}
          component={AppNavigator}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

