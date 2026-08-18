import {StyleSheet, View, Image, TextInput, Text} from 'react-native';
import React from 'react';
import colors from '../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../styles/responsiveSize';

interface InputWithLabelAndIcon {
  marginTop?: number;
  icon?: any;
  placeholder?: string;
  value?: string;
  onChangeText?: any;
  keyboardType?: any;
  errorMsg?: string;
  edit?: string;

}

const InputWithLabelAndIcon: React.FC<InputWithLabelAndIcon> = ({
  marginTop,
  icon,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  errorMsg,
  edit,
}) => {
  return (
    <View>
      <View
        style={[
          styles.inputContainer,
          {marginTop: verticalScale(marginTop !== undefined ? marginTop : 0)},
        ]}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Image resizeMode="contain" source={icon} style={styles.iconStyle} />
        </View>

        {/* TextInput */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          style={styles.textInputStyle}
          keyboardType={keyboardType}
          editable={edit ? false : true}
          placeholderTextColor={colors.placeHolderTextColor}
        

        />
      </View>
      <View
        style={{
          marginHorizontal: scale(24),
        }}>
        <Text
          style={{
            textAlign: 'right',
            color: colors.mainRed,
            fontSize: textScale(12),
            paddingTop: verticalScale(5),
          }}>
          {errorMsg}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    height: moderateScale(68),
    borderWidth: 1,
    borderColor: colors.borderColor,
    marginHorizontal: scale(24),
    borderRadius: moderateScale(18),
    flexDirection: 'row',
  },
  iconContainer: {
    width: moderateScale(24),
    height: moderateScale(24),
    top: verticalScale(22),
    left: scale(18),
    bottom: verticalScale(22),
  },
  iconStyle: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  textInputStyle: {
    paddingHorizontal: scale(32),
    color: colors.black,
    fontSize: textScale(16),
  },
});

export default InputWithLabelAndIcon;
