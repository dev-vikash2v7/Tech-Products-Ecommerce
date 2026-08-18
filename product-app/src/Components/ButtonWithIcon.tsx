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

interface ButtonIconProps {
  buttonContainerStyle?: ViewStyle;
  disabled?: boolean;
  onPress: () => void;
  icon: any;
  label: string;
  customStyle?: ViewStyle;
  labelStyle?: any;
  customLabelStyle?: any;
}

const ButtonWithIcon: React.FC<ButtonIconProps> = ({
  buttonContainerStyle,
  disabled,
  onPress,
  icon,
  label,
  customLabelStyle,
}) => {
  return (
    <View style={styles.container}>
      {!disabled ? (
        <TouchableOpacity
          activeOpacity={0.7}
          style={{...buttonContainerStyle}}
          disabled={disabled}
          onPress={onPress}>
          <Image resizeMode="contain" source={icon} style={styles.imgStyle} />
        </TouchableOpacity>
      ) : (
        <View />
      )}
      <Text style={[styles.lableStyle, {...customLabelStyle}]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  imgStyle: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(10),
    marginHorizontal: scale(24),
    marginTop: verticalScale(24),
  },
  lableStyle: {
    fontWeight: '600',
    fontSize: scale(18),
    color: colors.greyScale,
    paddingRight: scale(130),
  },
});

export default ButtonWithIcon;
