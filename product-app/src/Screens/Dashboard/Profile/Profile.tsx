import { View, Text, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from './styles';
import { UserCard } from '../../../Components';
import { constants, imagePath } from '../../../constants';
import { scale, verticalScale } from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector } from 'react-redux';
import { widthToDp } from '../../../utils/responsive';
import UserCardTwo from '../../../Components/UserCardTwo';

const Profile = () => {
  const navigation: any = useNavigation();

  const user: any = useSelector((state: any) => state?.auth?.userDetails);

  const handlePress = (index: number) => {
    if (index === 0) {
      navigation.navigate(navigationStrings.MY_LISTINGS);
    } else if (index === 1) {
      navigation.navigate(navigationStrings.MY_PURCHASES);
    } else if (index === 2) {
      navigation.navigate(navigationStrings.MY_FAVORITES);
    } else if (index === 3) {
      navigation.navigate(navigationStrings.MY_REVIEWS);
    } else {
      navigation.navigate(navigationStrings.MY_TIER);
    }
  };

  function renderHeader() {
    return (
      <UserCardTwo
        paddingContainer={widthToDp(3.5)}
        label={
          user.firstName && user.lastName
            ? user.firstName + ' ' + user.lastName
            : 'Your Name'
        }
        labelStyle={styles.namingStyle}
        smallText={user.email ? user.email : 'hamza@gmail.com'}
        smallTextStyle={styles.smallTextStyles}
        show={false}
        onPress={() => navigation.navigate(navigationStrings.EDIT_PROFILE)}
        rightComponent={() => { }
          //   (
          //   <TouchableOpacity
          //     style={{
          //       position: 'absolute',
          //       right: scale(10),
          //       top: verticalScale(30),
          //     }}
          //     onPress={() => navigation.navigate(navigationStrings.EDIT_PROFILE)}>
          //     <Image
          //       resizeMode="contain"
          //       source={imagePath.icEdit}
          //       style={{
          //         width: scale(15),
          //         height: verticalScale(15),
          //         marginRight: scale(10),
          //       }}
          //     />
          //   </TouchableOpacity>
          // )
        }
      />
    );
  }

  function renderProfileItems() {
    return (
      <View style={styles.profileItemBox}>
        {constants.profileItems.map((item, index) => {
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handlePress(index)}
              key={item.id}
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
                <Image
                  resizeMode="contain"
                  source={item.icon}
                  style={styles.iconStyle}
                />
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
      {renderHeader()}
      {renderProfileItems()}
    </SafeAreaView>
  );
};

export default Profile;
