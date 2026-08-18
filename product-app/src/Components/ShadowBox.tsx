import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  View,
  Image,
} from 'react-native';
import React from 'react';
import colors from '../styles/colors';
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';

interface ShadowBoxProps {
  icon?: any;
  label?: string;
  title?: string;
}

const ShadowBox: React.FC<ShadowBoxProps> = ({icon, label, title}) => {
  return (
    <View style={styles.ShadowBox}>
      <View style={styles.smallBox}>
        <Image resizeMode="contain" source={icon} style={styles.imageStyle} />
      </View>
      <View style={styles.textAllignment}>
        <Text style={styles.labelStyle}>{label}</Text>
        <Text style={styles.mainTitle}>{title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  ShadowBox: {
    flexDirection: 'row',
    height: moderateScale(80),
    borderRadius: moderateScale(10),
    elevation: 5,
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 11},
    shadowOpacity: 0.1,
    shadowRadius: 24,
    marginHorizontal: scale(24),
    marginTop: verticalScale(24),
  },
  smallBox: {
    width: moderateScale(50),
    height: moderateScale(50),
    backgroundColor: colors.boxGrey,
    top: verticalScale(15),
    left: scale(15),
    bottom: verticalScale(15),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(5),
  },
  imageStyle: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  labelStyle: {
    fontSize: moderateScale(11),
    color: colors.textColor,
    fontWeight: '700',
  },
  mainTitle: {
    fontSize: moderateScale(14),
    color: colors.black,
    fontWeight: '800',
  },
  textAllignment: {
    left: scale(30),
    top: verticalScale(22),
    bottom: verticalScale(19),
  },
});

export default ShadowBox;
