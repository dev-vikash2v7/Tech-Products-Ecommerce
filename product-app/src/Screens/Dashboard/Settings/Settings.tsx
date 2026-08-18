import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {UserCard} from '../../../Components';
import {constants, imagePath, strings} from '../../../constants';
import {verticalScale} from '../../../styles/responsiveSize';
import {useNavigation} from '@react-navigation/native';
import navigationStrings from '../../../constants/navigationStrings';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {logoutUser} from '../../../redux/actions/registerAction';
import { Icon } from 'react-native-paper';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Settings: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state?.auth?.userDetails);
  const state = useSelector(state => state?.auth);
  const navigation: any = useNavigation();

  const settingItems = [
    {
      id: '1',
      label: strings.CONTACT_US,
      iconName: 'email-edit-outline',
      onPress: () => {
        navigation.navigate('ContactUs');
      },
    },
    {
      id: '2',
      label: strings.SUBMIT_FEEDBACK,
      iconName: 'email-edit-outline',
      onPress: () => {
        navigation.navigate('Feedback');
      },
    },
    {
      id: '3',
      label: 'FAQs',
      icon: imagePath.icTerms,
      onPress: () => {
        navigation.navigate(navigationStrings.HELP);
      },
    },
    {
      id: '4',
      label: strings.TERM_OF_USE,
      icon: imagePath.icTerms,
      onPress: () => {
        navigation.navigate('TermsOfUse');
      },
    },
    {
      id: '5',
      label: strings.PRIVACY_POLICY,
      icon: imagePath.icTerms,
      onPress: () => {
        navigation.navigate('PrivacyPolicy');
      },
    },
    {
      id: '6',
      label: strings.LOGOUT,
      icon: imagePath.icLogout,
      onPress: () => {
        handleLogout();
      },
    },
  ];

  const handleLogout = async () => {
    // alert to ask for logout

    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: `I'm sure`,
        onPress: async () => {
          await dispatch(
            logoutUser({
              navigation: () =>
                navigation.replace(navigationStrings.AUTH, {
                  screen: navigationStrings.REGISTER,
                }),
            }),
          );
        },
        style: 'cancel',
      },
    ]);
  };

  // Render

  // function renderHeader() {
  //   return (
  //     <UserCard
  //       icon={
  //         user?.profileImageUrl
  //           ? {uri: user?.profileImageUrl}
  //           : imagePath.icProfile
  //       }
  //       iconStyle={styles.profileStyle}
  //       label={
  //         user.firstName && user.lastName
  //           ? `${user.firstName} ${user.lastName}`
  //           : 'Your Name'
  //       }
  //       labelStyle={styles.namingStyle}
  //       smallText={user.email ? user.email : 'hamza@gmail.com'}
  //       smallTextStyle={styles.smallTextStyles}
  //     />
  //   );
  // }

  function renderProfileItems() {
    return (
      <View style={styles.profileItemBox}>
        {settingItems.map((item, index) => {
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => item?.onPress()}
              key={index}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              {/* Image Icon */}
              <View
                style={[
                  styles.imageHolder,
                  {
                    marginTop:
                      index === 0 ? verticalScale(21) : verticalScale(10),
                  },
                ]}>
                {item.iconName ? (
                  <Icon source={item.iconName} size={24} color="black" />
                ) : (
                  <Image source={item.icon} style={styles.iconStyle} />
                )}
              </View>
              {/* Title */}
              <Text style={styles.labelStyle}>{item.label}</Text>

              {/* Arrow Icon */}
              <View style={styles.arrowCont}>
                <Image
                  resizeMode="contain"
                  source={imagePath.icRightArrow}
                  style={styles.arrowLeft}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {/* {renderHeader()} */}
      {renderProfileItems()}
    </SafeAreaView>
  );
};

export default Settings;
