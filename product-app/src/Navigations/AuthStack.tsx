import React from 'react';
import navigationStrings from '../constants/navigationStrings';
import * as Screens from '../Screens';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TermsOfUse from '../Screens/Dashboard/Settings/TermsOfUse';
import PrivacyPolicy from '../Screens/Dashboard/Settings/PrivacyPolicy';
import Login from '../Screens/Login&Signup/Login';

const Auth = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Auth.Navigator initialRouteName={navigationStrings.REGISTER}>
      <>
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.ONBOARDING}
          component={Screens.OnBoarding}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.REGISTER}
          component={Screens.Register}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.REGISTER2}
          component={Login}
        />

        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={'TermsOfUse'}
          component={TermsOfUse}
        />

        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={'PrivacyPolicy'}
          component={PrivacyPolicy}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.VERIFY_PHONE_NUMBER}
          component={Screens.VerifyPhoneNumber}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.CREATING_PROFILE}
          component={Screens.CreatingProfile}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.PROFILE_CREATED_SUCCESSFULLY}
          component={Screens.ProfileCreatedSuccessfully}
        />
        <Auth.Screen
          options={{
            headerShown: false,
          }}
          name={navigationStrings.SPLASH_SCREEN_AFTER}
          component={Screens.SplashScreenAfter}
        />
      </>
    </Auth.Navigator>
  );
};

export default AuthStack;
