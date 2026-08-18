import {TouchableOpacity, Image, ViewStyle} from 'react-native';
import React, {FC} from 'react';
import colors from '../styles/colors';
import {scale} from '../styles/responsiveSize';

interface IconButtonProps {
  icon: any;
  iconStyle: any;
  containerStyle: any;
  onPress?: any;
}
const IconButton: FC<IconButtonProps> = ({
  icon,
  iconStyle,
  containerStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={{
        ...containerStyle,
      }}
      onPress={onPress}>
      <Image
        resizeMode="contain"
        source={icon}
        style={{
          width: scale(24),
          height: scale(24),
          ...iconStyle,
        }}
      />
    </TouchableOpacity>
  );
};

export default IconButton;
