import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import colors from '../../styles/colors';
import {
  height,
  moderateScale,
  scale,
  textScale,
  verticalScale,
  width,
} from '../../styles/responsiveSize';

const styles = StyleSheet.create({
  mainScreen: {
    width: width,
  },
  secondStyle: {
    flex: 2,
    marginTop: Platform.OS === 'ios' ? verticalScale(50) : verticalScale(15),
    marginHorizontal: Platform.OS === 'ios' ? scale(15) : 0,
  },
  imageStyle: {
    width: '100%',
    height: '100%',
  },
  imageDetail: {
    flex: 0.8,
    marginBottom: verticalScale(30),
    paddingHorizontal: scale(15),
    marginTop: verticalScale(30),
  },
  imageTitle: {
    fontSize: textScale(30),
    fontWeight: '800',
    color: colors.black,
    paddingRight: scale(8),
  },
  imageDescription: {
    color: colors.textColor,
    fontWeight: '400',
    fontSize: textScale(16),
    paddingTop: verticalScale(30),
    paddingRight: scale(20),
  },
  dotstyle: {
    borderRadius: moderateScale(30),
    marginHorizontal: scale(3),
    height: verticalScale(5),
  },
  dotBehaviour: {
    flexDirection: 'row',
  },
  footerContainer: {
    height: moderateScale(50),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    bottom: verticalScale(30),
    marginHorizontal: verticalScale(15),
  },
  paginationDots: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  onBoardingButton: {
    height: moderateScale(60),
    width: moderateScale(60),
    borderRadius: moderateScale(60),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStartedButton: {
    height: moderateScale(60),
    width: moderateScale(360),
    borderRadius: moderateScale(10),
  },
  paddingStyles: {
    // paddingHorizontal: scale(15),
    marginVertical: verticalScale(22),
  },
  arrowStyle: {width: moderateScale(22), height: moderateScale(15)},
});

export default styles;
