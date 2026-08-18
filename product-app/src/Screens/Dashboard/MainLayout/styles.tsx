import React from 'react';
import {StyleSheet} from 'react-native';
import colors from '../../../styles/colors';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../../styles/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerContainer: {
    height: moderateScale(48),
    paddingHorizontal: scale(24),
    marginVertical: verticalScale(10),
  },
  profileImage: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(50),
  },
  profileImgStyle: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(50),
  },
  iconContainer: {
    width: moderateScale(24),
    height: moderateScale(24),
    marginTop: verticalScale(10),
  },
  iconStyle: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  titleStyle: {
    fontFamily: 'Roboto-Bold',
    fontSize: moderateScale(18),
    color: colors.greyScale,
    fontWeight: '700',
    alignSelf: 'center',
  },
  mainRedTabIcon: {
    height: moderateScale(74),
    width: moderateScale(62),
    borderRadius: moderateScale(32),
    // backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    top: verticalScale(-10),
  },
  mainStyle: {
    width: moderateScale(70),
    marginRight: 1.5,
    height: moderateScale(50),
  },
  tabBarContainer: {
    justifyContent: 'flex-end',
    height: moderateScale(60),
  },
  tabBarContent: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: scale(12),
    backgroundColor: colors.white,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  headerCont: {
    height: moderateScale(48),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(24),
    marginTop: verticalScale(10),
    marginBottom: verticalScale(10),
  },
});

export default styles;
