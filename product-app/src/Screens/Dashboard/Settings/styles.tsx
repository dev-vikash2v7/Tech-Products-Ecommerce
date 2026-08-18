import React from 'react';
import { StyleSheet } from 'react-native';
import colors from '../../../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  // Styles for each option in the modal
  optionButton: {
    backgroundColor: colors.mainRed, // Example color
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: 200, // Set a fixed width for the buttons
  },
  optionText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // Styles for the button that triggers the modal
  selectOptionView: {
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  selectOptionButton: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#ddd',
    padding: 10,
    width: '100%', // Full width
  },
  selectOptionText: {
    textAlign: 'center',
    color: '#333', // Example text color
  },
  profileStyle: {
    width: moderateScale(52),
    height: moderateScale(52),
    borderRadius: moderateScale(52),
  },
  namingStyle: {
    fontSize: textScale(18),
    fontWeight: '800',
    fontFamily: 'Roboto-Bold',
    color: colors.black,
    paddingTop: verticalScale(22),
    paddingLeft: scale(17),
  },
  smallTextStyles: {
    color: colors.lightGrey2,
    paddingLeft: scale(15),
  },
  profileItemBox: {
    height: moderateScale(325),
    width: moderateScale(325),
    borderRadius: moderateScale(20),
    borderWidth: 1.5,
    borderColor: colors.inactiveDots,
    marginTop: verticalScale(40),
    marHorizontal: scale(24),
    alignSelf: 'center',
  },
  imageHolder: {
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: moderateScale(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(20),
    backgroundColor: colors.boxGrey,
  },
  iconStyle: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
  labelStyle: {
    marginLeft: scale(14),
    fontSize: textScale(14),
    fontWeight: '700',
    fontFamily: 'Roboto-Regular',
    color: colors.black,
    flex: 1,
    paddingTop: verticalScale(10),
  },
  arrowLeft: {
    width: moderateScale(6),
    height: moderateScale(10),
  },
  arrowCont: {
    marginRight: scale(20),
    marginTop: verticalScale(10),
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
  helpPortal: {
    flex: 1,
    width: moderateScale(325),
    borderRadius: moderateScale(15),
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: colors.boxGrey,
    marginTop: verticalScale(25),
  },
  labelTextStyle: {
    fontSize: textScale(14),
    paddingTop: verticalScale(14),
    paddingHorizontal: scale(20),
  },
  faqItem: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(24),
    // Add other styling as needed
  },
  faqQuestion: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.mainRed,
    // Add other styling as needed
  },
  faqAnswer: {
    fontSize: 14,
    color: colors.greyScale,
    marginTop: verticalScale(5),
    // Add other styling as needed
  },
  lineDivider: {
    marginTop: verticalScale(18),
    // Add other styling as needed
  },
});

export default styles;
