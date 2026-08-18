import {View, Text, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import imagePath from '../../constants/imagePath';
import strings from '../../constants/lang';
import navigationStrings from '../../constants/navigationStrings';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ProfileCreatedSuccessfullyProps {
  navigation: any;
}
const ProfileCreatedSuccessfully: React.FC<ProfileCreatedSuccessfullyProps> = ({
  navigation,
}) => {
  useEffect(() => {
    const timer = setTimeout(async () => {
      navigation.replace(navigationStrings.MAIN, {
        screen: navigationStrings.VERIFY_YOURSELF,
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View
      style={[
        styles.container,
        {justifyContent: 'center', alignItems: 'center'},
      ]}>
      <View style={styles.successCont}>
        <Image
          resizeMode="contain"
          source={imagePath.icSuccess}
          style={styles.successStyle}
        />
      </View>
      <Text style={styles.profileCreated}>
        {strings.PROFILE_CREATED_SUCCESSFULLY}
      </Text>
    </View>
  );
};

export default ProfileCreatedSuccessfully;
