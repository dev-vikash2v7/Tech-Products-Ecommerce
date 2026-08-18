import React from 'react';
import { StyleSheet } from 'react-native';
import colors from '../../styles/colors';
import { moderateScale, scale, verticalScale } from '../../styles/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  backArrowCategory: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: colors.neutral,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  profileImage: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(55),
  },
  notificationContainer: {
    width: moderateScale(325),
    height: moderateScale(88),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.inactiveDots,
  },
  imageContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
  },
  imgStyle: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
  },
  notificationTextContainer: {
    flex: 1,
    marginHorizontal: scale(14),
  },
  nameOfUser: {
    fontSize: moderateScale(11),
    fontWeight: '800',
    color: colors.black,
  },
  styleOfNotification: {
    fontSize: moderateScale(12),
    fontWeight: '600',
    color: colors.textColor,
  },
  timeStyle: {
    fontSize: moderateScale(10),
    fontWeight: '600',
    color: colors.lightGrey2,
    marginTop: verticalScale(4),
  },
});

export default styles;
