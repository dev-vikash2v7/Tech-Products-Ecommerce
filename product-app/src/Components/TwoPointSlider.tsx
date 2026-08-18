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
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {
  moderateScale,
  scale,
  verticalScale,
  width,
} from '../styles/responsiveSize';

interface TwoPointSliderProps {
  values?: number[];
  onValuesChange?: any;
  min?: number;
  max?: number;
  prefix?: string;
  postfix?: string;
}

const TwoPointSlider: React.FC<TwoPointSliderProps> = ({
  values,
  onValuesChange,
  min,
  max = 1001, // default max value set to 1001
  prefix,
  postfix,
}) => {
  return (
    <MultiSlider
      values={values}
      sliderLength={width - scale(24) * 2 - 20}
      min={min}
      max={max}
      step={1}
      markerOffsetY={20}
      selectedStyle={{
        backgroundColor: colors.black,
      }}
      trackStyle={styles.trackStyle}
      minMarkerOverlapDistance={50}
      customMarker={e => {
        const isAtMax = e.currentValue >= 1000;
        let displayValue = e.currentValue === 1001 ? '1000+' : e.currentValue;
        return (
          <View style={styles.container}>
            <View style={[styles.value, {...styles.shadow}]} />
            <Text
              style={[
                styles.textStyle,
                isAtMax ? styles.adjustTextPosition : {}, // Apply different styles if at max
              ]}>
              {prefix}
              {displayValue}
              {postfix}
            </Text>
          </View>
        );
      }}
      onValuesChange={values => onValuesChange(values)}
    />
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
  },
  container: {
    height: moderateScale(60),
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackStyle: {
    height: moderateScale(5),
    borderRadius: moderateScale(5),
    backgroundColor: colors.boxGrey,
  },
  value: {
    height: moderateScale(13),
    width: moderateScale(13),
    borderRadius: moderateScale(15),
    borderWidth: 2,
    borderColor: colors.black,
    backgroundColor: colors.white,
    bottom: verticalScale(5),
  },
  textStyle: {
    color: colors.lightGrey2,
    // marginTop: verticalScale(5),
    minWidth: 50,
  },
  adjustTextPosition: {
    right: 0,
  },
});

export default TwoPointSlider;
