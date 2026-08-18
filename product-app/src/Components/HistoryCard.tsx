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
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';
import colors from '../styles/colors';
import {imagePath} from '../constants';

interface HistoryCardProps {
  icon?: any;
  label?: string;
  subLabel?: string;
  status?: string;
  price?: string;
  onPress?: any;
}

const HistoryCard: React.FC<HistoryCardProps> = ({
  icon,
  label,
  subLabel,
  status,
  price,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.historyCardCont}>
      <View style={{flexDirection: 'row'}}>
        {/* Icon Holder */}
        <View style={styles.iconHolder}>
          <Image resizeMode="contain" source={icon} style={styles.iconStyle} />
        </View>

        {/* Middle Container */}
        <View
          style={{
            marginLeft: scale(25),
            marginTop: verticalScale(11),
          }}>
          {/* Title */}
          <Text>{label}</Text>
          {/* Subtitle */}
          <Text>{subLabel}</Text>

          {/* Status */}
          <View style={styles.statusContainer}>
            {/* Icon */}
            <Image
              resizeMode="contain"
              source={imagePath.icStatus}
              style={{height: moderateScale(8), width: moderateScale(8)}}
            />
            {/* Status Text */}
            <Text style={styles.statusText}>{status}</Text>
          </View>
        </View>
        {/* Price */}
        <Text style={styles.priceText}>{price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  historyCardCont: {
    width: moderateScale(325),
    height: moderateScale(80),
    borderRadius: scale(13),
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    backgroundColor: colors.white,
    marginHorizontal: scale(24),
    marginVertical: verticalScale(16),
    flexDirection: 'row',
  },
  iconHolder: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: colors.boxGrey,
    marginTop: verticalScale(20),
    marginLeft: scale(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    width: moderateScale(60),
    height: moderateScale(60),
  },
  statusContainer: {
    width: moderateScale(40),
    height: moderateScale(15),
    borderRadius: moderateScale(5),
    backgroundColor: colors.boxGrey,
    marginTop: verticalScale(2),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: moderateScale(7),
    color: colors.black,
    fontWeight: '600',
    paddingLeft: scale(5),
  },
  priceText: {
    marginTop: verticalScale(30),
    marginLeft: scale(50),
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: colors.black,
  },
});

export default HistoryCard;
