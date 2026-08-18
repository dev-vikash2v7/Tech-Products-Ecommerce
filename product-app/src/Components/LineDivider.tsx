import {StyleSheet, View} from 'react-native';
import React, {FC} from 'react';
import colors from '../styles/colors';
import {moderateScale, scale} from '../styles/responsiveSize';

interface LineDividerProps {
  lineStyle?: any;
}
const LineDivider: FC<LineDividerProps> = ({lineStyle}) => {
  return <View style={[styles.lineDivider, {...lineStyle}]} />;
};

const styles = StyleSheet.create({
  lineDivider: {
    height: 1,
    width: moderateScale(285),
    backgroundColor: colors.boxGrey,
    alignSelf: 'center',
    marginTop: scale(12),
  },
});

export default LineDivider;
