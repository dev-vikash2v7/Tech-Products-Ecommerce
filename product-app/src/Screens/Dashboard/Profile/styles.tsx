import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {heightToDp, widthToDp} from '../../../utils/responsive';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  profileStyle: {
    width: moderateScale(52),
    height: moderateScale(52),
    borderRadius: moderateScale(52),
  },
  uploadImageButton: {
    marginTop: 20, // Adjust based on layout
    alignSelf: 'center', // Centers the button
    padding: 10, // Adds padding for touchability
    borderRadius: 5, // Optional: adds rounded corners
    backgroundColor: '#f0f0f0', // Optional: adds background color
  },

  uploadImageText: {
    fontSize: 16, // Adjust based on your design
    color: '#000', // Text color
    // Add any other text styling you need
  },
  categoryText: {
    fontSize: textScale(18),
    fontFamily: 'Roboto-Bold',
    fontWeight: '800',
    color: colors.black,
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(10),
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
    height: moderateScale(279),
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
    tintColor: colors.mainRed,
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
  scrollViewStyle: {
    flex: 1, // This makes sure it takes up all available space
    // You can add additional styling as needed
  },
  buttonContainer: {
    margin: 10,
    // Additional styling if needed
  },
  productCard: {
    width: moderateScale(170),
    marginTop: verticalScale(22),
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: moderateScale(155),
    height: moderateScale(170),
    borderRadius: moderateScale(13),
  },
  myFavouritesContainerStyle: {
    marginHorizontal: scale(14),
    paddingBottom:
      Platform.OS === 'ios' ? verticalScale(254) : verticalScale(180),
  },
  heartIconContainer: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderRadius: moderateScale(10),
    backgroundColor: colors.white,
    position: 'absolute',
    right: scale(10),
    top: verticalScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 3,
    shadowRadius: 10,
    elevation: 4,
  },
  imgLoveStyle: {
    width: moderateScale(12),
    height: moderateScale(12),
  },
  editDelBtnContainer: {
    width: widthToDp(7),
    height: heightToDp(7),
    borderRadius: moderateScale(10),
    backgroundColor: colors.white,
    position: 'absolute',
    right: scale(10),
    top: verticalScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 3,
    shadowRadius: 10,
    elevation: 4,
  },
  editDelBtn: {
    width: widthToDp(4.5),
  },
  nameAndPrice: {
    fontWeight: '700',
    fontSize: textScale(14),
    color: colors.black,
    paddingTop: verticalScale(8),
  },
  detailsStyle: {
    fontSize: textScale(11),
    fontWeight: '600',
    fontFamily: 'Roboto-Regular',
    color: colors.textColor,
    textAlign: 'center',
    paddingTop: verticalScale(8),
  },
  reviewBox: {
    flexDirection: 'row',
    width: moderateScale(325),
    height: moderateScale(120),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    marginTop: verticalScale(28),
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    alignSelf: 'center',
  },
  reviewProfileImage: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(7),
    marginLeft: scale(7),
    marginTop: verticalScale(7),
  },
  imgStyle: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(7),
  },
  reviewerName: {
    fontSize: textScale(14),
    fontWeight: '700',
    fontFamily: 'Roboto-Regular',
    color: colors.black,
    paddingTop: verticalScale(7),
  },
  dateOfReview: {
    fontSize: textScale(9),
    fontWeight: '600',
    fontFamily: 'Roboto-Regular',
    color: colors.lightGrey5,
    paddingTop: verticalScale(4),
  },
  reviewText: {
    fontSize: textScale(9),
    width: moderateScale(243),
    fontFamily: 'Roboto-Regular',
    color: colors.black,
    paddingTop: verticalScale(9),
  },
  starsStyle: {
    width: moderateScale(11),
    height: moderateScale(11),
    marginTop: verticalScale(29),
  },
  starsStyles: {
    width: moderateScale(11),
    height: moderateScale(11),
    marginTop: verticalScale(5),
  },
  starsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    right: scale(15),
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: moderateScale(189),
    alignSelf: 'center',
    marginTop: verticalScale(35),
  },
  imageContainer: {
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(60),
    borderWidth: 2,
    borderColor: colors.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
  },
  nameOf: {
    fontSize: textScale(20),
    color: colors.black,
    fontWeight: '800',
    marginTop: verticalScale(16),
  },
  memberSince: {
    fontWeight: '700',
    fontSize: textScale(17),
    color: colors.lightGrey2,
    marginTop: verticalScale(7),
  },
  reviewCount: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  countStyle: {
    fontSize: textScale(11),
    fontWeight: '600',
    color: colors.black,
    paddingTop: verticalScale(3),
    paddingLeft: scale(7),
  },
  reportingReasonCont: {
    width: moderateScale(325),
    height: moderateScale(204),
    borderRadius: moderateScale(15),
    borderWidth: 2,
    borderColor: colors.boxGrey,
    alignSelf: 'center',
    marginTop: verticalScale(30),
  },
  labelTextStyle: {
    fontSize: textScale(14),
    paddingTop: verticalScale(14),
    paddingHorizontal: scale(20),
  },
  buttonContainerStyle: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(20),
    height: moderateScale(50),
    marginHorizontal: scale(24),
    borderRadius: moderateScale(30),
    backgroundColor: colors.mainRed,
  },
  labelStyle2: {
    fontWeight: '800',
    fontSize: textScale(16),
    color: colors.white,
  },
  imageAlignment: {},
  myListingIcon: {
    position: 'absolute',
    flexDirection: 'row',
  },
  noProductImage: {
    width: moderateScale(200),
    height: moderateScale(200),
  },
  emptyShelves: {
    fontSize: textScale(11),
    color: colors.placeHolderTextColor,
    paddingHorizontal: scale(20),
    textAlign: 'center',
  },
  uploadImage: {
    marginTop: verticalScale(12),
    textAlign: 'center',
    color: colors.black,
    fontWeight: '700',
    fontSize: textScale(16),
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
  reviewsContainer: {
    marginTop: 20,
    paddingHorizontal: 15, // Adjust as needed
  },
  reviewItemContainer: {
    backgroundColor: 'white', // Choose a background color that fits your app's theme
    borderRadius: 10,
    padding: 10,
    marginRight: 15, // Spacing between items
    marginBottom: 10,
    // marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  reviewText2: {
    fontSize: 14,
    color: colors.black, // Adjust color as needed
    marginBottom: 5,
    marginTop: 10,
    padding: 10,
  },
  rating: {
    alignSelf: 'center',
  },
});

export default styles;
