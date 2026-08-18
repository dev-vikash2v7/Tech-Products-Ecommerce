import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  Image,
  View,
} from 'react-native';
import React from 'react';
import colors from '../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../styles/responsiveSize';
import { imagePath, strings } from '../constants';
import { useNavigation } from '@react-navigation/native';

interface UserCardProps {
  iconStyle?: any;
  icon?: any;
  labelStyle?: any;
  label?: string;
  starsComponent?: any;
  rightComponent?: any;
  reviewCount?: any;
  smallText?: string;
  smallTextStyle?: any;
  show?: boolean;
  paddingContainer?: any;
  onPress?: () => void;
}

const UserCardTwo: React.FC<UserCardProps> = ({
  iconStyle,
  icon,
  label,
  labelStyle,
  starsComponent,
  reviewCount,
  rightComponent,
  smallText,
  smallTextStyle,
  show,
  paddingContainer,
  onPress,
}) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={onPress}>
      <View
        style={[
          styles.cardContainer,
          {
            paddingHorizontal: paddingContainer ? paddingContainer : 0,
          },
        ]}>
        {/* Profile Image */}
        {show ? (
          <View style={styles.profileImageContainer}>
            <Image resizeMode="contain" source={icon} style={{ ...iconStyle }} />
          </View>
        ) : null}

        {/* Name & Review */}
        <View>
          <Text style={{ ...labelStyle }}>{label}</Text>
          <View style={styles.reviewContainer}>
            {/* Review stars */}
            {starsComponent}
            {/* Review Counts */}
            <Text style={[styles.reviewCountStyle, { ...smallTextStyle }]}>
              {smallText}
            </Text>
          </View>
        </View>
        {rightComponent()}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    paddingBottom: moderateScale(20),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    marginHorizontal: scale(28),
    marginTop: verticalScale(17),
  },
  profileImageContainer: {
    width: moderateScale(52),
    height: moderateScale(52),
    borderRadius: moderateScale(52),
    marginLeft: scale(18),
    backgroundColor: colors.lightGrey,
    marginTop: verticalScale(14),
  },
  reviewContainer: {
    flexDirection: 'row',
  },
  reviewCountStyle: {
    fontSize: textScale(11),
    fontWeight: '600',
    fontFamily: 'Roboto-Regular',
    color: colors.black,
    paddingTop: verticalScale(2),
    paddingLeft: scale(8),
  },
});

export default UserCardTwo;
