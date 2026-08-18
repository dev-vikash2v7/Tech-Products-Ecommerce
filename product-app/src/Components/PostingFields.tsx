import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {FC} from 'react';
import {imagePath, strings} from '../constants';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../styles/responsiveSize';
import colors from '../styles/colors';

interface PostingFieldsProps {
  label: string;
  subLabel: string;
  icon?: any;
  onPress?: any;
  input?: boolean;
  value?: string;
  onChangeText?: any;
  placeholder?: string;
  stylesOfInput?: any;
  keyboardType?: any;
}
const PostingFields: FC<PostingFieldsProps> = ({
  label,
  subLabel,
  icon,
  onPress,
  input,
  value,
  onChangeText,
  placeholder,
  stylesOfInput,
  keyboardType,
}) => {
  function renderTextInput() {
    return (
      <TextInput
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
        style={[styles.inputStyles, {...stylesOfInput}]}
        placeholder={placeholder}
        placeholderTextColor={colors.placeHolderTextColor}

      />
    );
  }
  return (
    <View>
      <TouchableOpacity style={styles.fieldContainer} onPress={onPress}>
        <View style={styles.textContainer}>
          <Text style={styles.titleStyle}>{label}</Text>
          {input ? (
            renderTextInput()
          ) : (
            <Text style={styles.selectedStyle}>{subLabel}</Text>
          )}
        </View>
        <Image resizeMode="contain" source={icon} style={styles.rightArrow} />
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  fieldContainer: {
    width: moderateScale(325),
    alignSelf: 'center',
    marginTop: verticalScale(19),
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    backgroundColor: colors.white,
    borderRadius: moderateScale(13),
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  titleStyle: {
    fontSize: textScale(14),
    color: colors.textColor,
    fontWeight: '700',
  },
  selectedStyle: {
    fontSize: textScale(16),
    color: colors.black,
    fontWeight: '800',
    paddingTop: verticalScale(8),
  },
  textContainer: {
    flex: 1,
  },
  rightArrow: {
    width: moderateScale(10),
    height: moderateScale(10),
    marginRight: scale(15),
  },
  inputStyles: {
    flex: 1,
    paddingTop: verticalScale(8),
    fontSize: textScale(16),
    color: colors.black,
    fontWeight: '800',
  },
});

export default PostingFields;
