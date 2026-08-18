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
import UserCard from './UserCard';
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';
import colors from '../styles/colors';

interface PaymentCardProps {
  icon?: any;
  label?: string;
  labelStyle?: any;
  buttonContainerStyle?: any;
  onPress?: any;
}

const PaymentCards: React.FC<PaymentCardProps> = ({
  icon,
  label,
  labelStyle,
  buttonContainerStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.paymentFieldCont, {...buttonContainerStyle}]}>
      {/* Icon Holder */}
      <View style={[styles.iconHolder]}>
        <Image resizeMode="contain" source={icon} style={styles.iconStyle} />
      </View>
      <Text style={{...labelStyle}}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  paymentFieldCont: {
    width: moderateScale(325),
    height: moderateScale(60),
    borderRadius: scale(13),
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    backgroundColor: colors.white,
    marginHorizontal: scale(24),
    marginTop: verticalScale(16),
    flexDirection: 'row',
  },
  iconHolder: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: colors.boxGrey,
    marginTop: verticalScale(10),
    marginLeft: scale(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    width: moderateScale(22),
    height: moderateScale(15),
  },
});

export default PaymentCards;
