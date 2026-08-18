import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import colors from '../styles/colors';

interface TextButtonProps {
  buttonContainerStyle?: any;
  disabled?: boolean;
  label: string;
  labelStyle?: TextStyle;
  label2?: string;
  label2Style?: TextStyle;
  onPress: () => void;
  loading?: boolean;
}

const TextButton: React.FC<TextButtonProps> = ({
  buttonContainerStyle,
  disabled,
  label,
  labelStyle,
  label2 = '',
  label2Style,
  onPress,
  loading,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.buttonStyle, {...buttonContainerStyle}]}
      disabled={disabled}
      onPress={() => onPress()}>
      {loading ? (
        <ActivityIndicator size="small" color={colors.white} />
      ) : (
        <Text
          style={{
            color: colors.white,
            ...labelStyle,
          }}>
          {label}
        </Text>
      )}

      {label2 !== '' && (
        <Text style={[styles.label2, {...label2Style}]}>{label2}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryColor,
  },
  label2: {
    flex: 1,
    textAlign: 'center',
    color: colors.white,
  },
});

export default TextButton;
