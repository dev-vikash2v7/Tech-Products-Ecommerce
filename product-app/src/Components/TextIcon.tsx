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
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';

interface TextIconProps {
  icon: any;
  title: string;
}

const TextIcon: React.FC<TextIconProps> = ({icon, title}) => {
  return (
    <View style={styles.iconText}>
      <View style={styles.iconHolder}>
        <Image resizeMode="contain" source={icon} style={styles.iconStyle} />
      </View>
      <Text style={styles.titleStyle}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  iconText: {
    flexDirection: 'row',
  },
  iconHolder: {
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(7),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.boxGrey,
    marginTop: verticalScale(12),
    marginLeft: scale(16),
  },
  iconStyle: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  titleStyle: {
    fontSize: scale(14),
    fontWeight: '700',
    fontFamily: 'Roboto-Regular',
    color: colors.black,
    marginTop: verticalScale(23),
    marginLeft: scale(22),
  },
});

export default TextIcon;
