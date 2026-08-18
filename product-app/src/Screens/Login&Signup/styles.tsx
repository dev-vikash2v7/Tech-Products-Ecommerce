import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import colors from '../../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../styles/responsiveSize';
import {widthToDp} from '../../utils/responsive';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    width: moderateScale(195),
    height: moderateScale(129),
    top: verticalScale(48),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    // backgroundColor: 'red',
  },
  imageStyle: {
    width: '100%',
    height: '100%',
  },
  welcomeText: {
    paddingHorizontal: scale(24),
    fontWeight: '600',
    fontSize: textScale(20),
    color: colors.black,
    paddingTop: verticalScale(50),
  },
  pleaseSignIn: {
    fontWeight: '600',
    fontSize: textScale(14),
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(70),
  },
  containerStyles: {
    borderWidth: 1,
    marginTop: verticalScale(40),
    marginHorizontal: scale(24),
    backgroundColor: colors.white,
    borderColor: colors.mainRed,
    borderRadius: moderateScale(30),
    height: moderateScale(80),
  },
  labelStyles: {
    backgroundColor: colors.white,
    paddingHorizontal: scale(6),
    marginTop: verticalScale(35),
    marginLeft: scale(20),
    color: colors.placeHolderTextColor,
  },
  inputStyles: {
    color: colors.black,
    paddingHorizontal: scale(70),
  },
  flagContainer: {
    position: 'absolute',
    left: scale(32),
    top: Platform.OS == 'ios' ? verticalScale(62) : verticalScale(67),
    backgroundColor: 'white',
  },
  // flagStyle: {height: moderateScale(24), width: moderateScale(24)},

  sameTextStyle: {
    color: colors.textColor,
    fontSize: textScale(14),
    fontWeight: '400',
    paddingHorizontal: scale(24),
    marginTop: verticalScale(15),
    textAlign: 'center',
  },

  sameTextStyle2: {
    color: colors.textColor,
    fontSize: textScale(14),
    fontWeight: '400',
    // paddingHorizontal: scale(24),
    marginTop: verticalScale(15),
    textAlign: 'center',
    marginEnd: 20,
  },
  termsCheckboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginLeft: 10,
    marginEnd: 10,
    // Add other styling as needed
  },
  checkbox: {
    marginRight: 10,
    // Adjust the size as needed; some platforms may ignore this
    width: 20,
    height: 20,
    // Add other styling as needed
  },
  buttonContainerStyle: {
    height: moderateScale(50),
    marginHorizontal: scale(24),
    borderRadius: moderateScale(30),
    backgroundColor: colors.mainRed,
    marginTop : 20
  },
  labelStyle: {
    fontWeight: '800',
    fontSize: textScale(16),
    color: colors.white,
  },
  backArrow: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: colors.neutral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyStyle: {
    color: colors.textBlack,
    fontWeight: '600',
    fontSize: textScale(24),
    textAlign: 'center',
    marginTop: verticalScale(40),
  },
  codeStyle: {
    color: colors.textColor,
    fontWeight: '400',
    fontSize: textScale(16),
    textAlign: 'center',
    marginTop: verticalScale(10),
  },
  root: {flex: 1, padding: 20},
  title: {textAlign: 'center', fontSize: textScale(30)},
  codeFieldRoot: {
    marginTop: verticalScale(70),
    marginHorizontal: scale(24),
  },
  cell: {
    width: widthToDp(18),
    // height: moderateScale(68),
    borderRadius: moderateScale(25),
    minHeight: 75,
    backgroundColor: colors.nonFocusCellBGColor,
    padding: verticalScale(20),
  },
  codeStyles: {
    fontSize: textScale(24),
    fontWeight: '700',
    textAlign: 'center',
  },
  focusCell: {
    borderWidth: 1,
    borderColor: colors.mainRed,
    backgroundColor: colors.focusCellBGColor,
  },
  // didnotReceiveCode: {
  //   color: colors.mainBlack,
  //   fontWeight: '600',
  //   fontSize: textScale(14),
  //   textAlign: 'center',
  //   marginTop: verticalScale(30),
  //   lineHeight: 20,
  // },
  // resendText: {
  //   color: colors.mainRed,    // Example color
  //   alignSelf: 'center',
  //   fontSize: textScale(14),             // Adjust fontSize as needed
  //   lineHeight: 18            // Adjust lineHeight to align with surrounding text
  // },

  didnotReceiveCodeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(30),
  },

  didnotReceiveCode: {
    color: colors.mainBlack,
    fontWeight: '600',
    fontSize: textScale(14),
  },

  resendButton: {
    // position: 'absolute',
  },

  resendText: {
    color: colors.mainRed,
    fontSize: textScale(14),
  },

  profilePictureContainer: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(10),
    alignSelf: 'center',
    marginTop: verticalScale(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(10),
  },
  editContainer: {
    width: moderateScale(25),
    height: moderateScale(25),
    borderRadius: moderateScale(5),
    backgroundColor: colors.white,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    right: scale(0),
    bottom: verticalScale(0),
    elevation: 4,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: {width: 2, height: 3},
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  editIcon: {
    width: moderateScale(10),
    height: moderateScale(10),
  },
  uploadImage: {
    marginTop: verticalScale(12),
    textAlign: 'center',
    color: colors.black,
    fontWeight: '700',
    fontSize: textScale(16),
  },
  successCont: {
    width: moderateScale(120),
    height: moderateScale(120),
  },
  successStyle: {
    width: moderateScale(120),
    height: moderateScale(120),
  },
  profileCreated: {
    marginTop: verticalScale(28),
    fontSize: textScale(24),
    fontWeight: '700',
    color: colors.textBlack,
  },
  verifyYourself: {
    paddingRight: scale(90),
  },
  proofStyle: {
    width: '100%',
    height: moderateScale(131),
    marginTop: verticalScale(29),
  },
  doItLater: {
    fontWeight: '700',
    fontSize: textScale(16),
    color: colors.black,
    textAlign: 'center',
    marginBottom: verticalScale(40),
    marginTop: verticalScale(10),
  },
  modalStyles: {
    width: moderateScale(300),
    height: moderateScale(200),
    backgroundColor: colors.white,
    borderRadius: moderateScale(20),
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTakePicture: {
    width: moderateScale(250),
    height: moderateScale(40),
    borderRadius: moderateScale(15),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGalleryPicture: {
    width: moderateScale(250),
    height: moderateScale(40),
    borderRadius: moderateScale(15),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(10),
  },
  closeButton: {
    width: moderateScale(250),
    height: moderateScale(40),
    borderRadius: moderateScale(15),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(10),
  },
  closeLabel: {
    color: colors.mainRed,
    fontWeight: '700',
    fontSize: textScale(16),
  },
});

export default styles;
