import React, {FC, useEffect, useState} from 'react';
import {View, Image, PermissionsAndroid} from 'react-native';
import {imagePath} from '../../constants';
import navigationStrings from '../../constants/navigationStrings';
import {useSelector} from 'react-redux';
import messaging from '@react-native-firebase/messaging';

interface SplashScreenAfterProps {
  navigation: any;
}

const SplashScreenAfter: FC<SplashScreenAfterProps> = ({navigation}) => {
  const [showImage, setShowImage] = useState(true);
  const state: any = useSelector((state: any) => state.auth);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setShowImage(false);
      const isLogin = state?.access_token;

      requestUserPermission();

      // navigation.replace(navigationStrings.AUT H, {
      //   screen: navigationStrings.REGISTER,
      // });
      // return;

      // 447893984019
      if (!isLogin) {
        navigation.replace(navigationStrings.AUTH, {
          screen: navigationStrings.REGISTER,
        });
      } else if (isLogin && !state?.userDetails?.email) {
        console.log('testing');
        navigation.replace(navigationStrings.AUTH, {
          screen: navigationStrings.CREATING_PROFILE,
        });
      } else if (isLogin && !state?.userDetails?.isVerified) {
        navigation.replace(navigationStrings.MAIN, {
          screen: navigationStrings.VERIFY_YOURSELF,
        });
      } else if (isLogin && state?.userDetails?.isVerified) {
        navigation.replace(navigationStrings.MAIN, {
          screen: navigationStrings.MAIN_LAYOUT,
        });
      }
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }

  return (
    <View>
      {showImage && (
        <Image
          source={imagePath.icSplash}
          style={{width: '100%', height: '100%'}}
          resizeMode="cover"
        />
      )}
    </View>
  );
};

export default SplashScreenAfter;
