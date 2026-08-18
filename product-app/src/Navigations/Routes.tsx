import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import navigationStrings from '../constants/navigationStrings';

import AuthStack from './AuthStack';
import MainStack from './MainStack';
import {SplashScreenAfter} from '../Screens';
const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={navigationStrings.SPLASH_SCREEN_AFTER}
        screenOptions={{headerShown: false}}>
        <Stack.Screen
          name={navigationStrings.SPLASH_SCREEN_AFTER}
          component={SplashScreenAfter}
        />
        <Stack.Screen name={navigationStrings.MAIN} component={MainStack} />
        <Stack.Screen name={navigationStrings.AUTH} component={AuthStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
