import React from 'react';
import {StyleSheet} from 'react-native';
import colors from '../../../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import {constants} from '../../../constants';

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
    height: moderateScale(232),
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
    height: moderateScale(308),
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
  searchContainer: {
    height: moderateScale(50),
    marginHorizontal: scale(24),
    marginTop: verticalScale(33),
  },
  searchBarContainer: {
    height: moderateScale(50),
    backgroundColor: colors.lightGrey,
    borderRadius: moderateScale(30),
    flexDirection: 'row',
  },
  searchIcon: {
    width: moderateScale(15),
    height: moderateScale(15),
    left: scale(26),
    top: verticalScale(17),
    bottom: verticalScale(17),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchStyle: {
    width: moderateScale(15),
    height: moderateScale(15),
  },
  searchTextContainer: {
    flex: 1,
    left: scale(16),
  },
  textInputSearch: {
    flex: 1,
    marginHorizontal: scale(30),
    color: '#000',
  },
  messagesText: {
    fontSize: textScale(15),
    fontWeight: 'bold',
    color: colors.black,
    marginVertical: verticalScale(20),
    marginHorizontal: scale(24),
  },
  userListContainer: {
    flexDirection: 'row',
    marginHorizontal: scale(24),
  },
  profileImageWrapper: {
    width: moderateScale(70),
    height: moderateScale(70),
    borderRadius: moderateScale(35),
    marginTop: verticalScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2, // Adjust the border thickness
    borderColor: colors.mainRed,
  },
  profileImageStyle: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(35),
  },
  nameLast: {
    flex: 1,
    marginTop: verticalScale(16),
    marginHorizontal: scale(16),
  },
  nameStyle: {
    fontSize: textScale(13),
    fontWeight: '700',
    color: colors.black,
    paddingVertical: verticalScale(5),
  },
  lastMessage: {
    fontSize: textScale(11),
    fontWeight: '400',
    color: colors.textColor,
  },
  timeStyle: {
    fontSize: textScale(11),
    fontWeight: '700',
    color: colors.mainRed,
  },
  timeUncount: {
    marginTop: verticalScale(16),
  },
  uncountContainer: {
    width: moderateScale(25),
    height: moderateScale(25),
    borderRadius: moderateScale(25),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(10),
  },
  unreadCountText: {
    fontSize: textScale(11),
    fontWeight: '700',
    color: colors.white,
  },
  unreadCountContainer: {
    backgroundColor: colors.mainRed,
    borderRadius: 10, // Half of the height and width to make it a circle
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5, // Adjust as needed
  },
  unreadCountText2: {
    color: 'white',
    fontSize: 12,
  },
  headerContainer: {
    flexDirection: 'row',
    marginHorizontal: scale(24),
    marginTop: verticalScale(20),
  },
  arrowWrapper: {
    width: moderateScale(40),
    height: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: colors.neutral,
  },
  backArrow: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
  profileImageContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),

    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(15),
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(20),
  },
  nameOnline: {
    flex: 1,
    marginLeft: scale(12),
    marginTop: verticalScale(10),
  },
  nameStyles: {
    fontSize: textScale(9),
    fontWeight: '800',
    color: colors.black,
  },
  onlineStatus: {
    fontSize: textScale(7),
    fontWeight: '600',
    color: colors.green,
    paddingTop: verticalScale(3),
  },
  chatsInputContainerWithSend: {
    flexDirection: 'row',
    marginHorizontal: scale(24),
    alignSelf: 'center',
    marginBottom: verticalScale(10),
    // paddingBottom: verticalScale(30)
    // backgroundColor: colors.mainRed,
  },
  textInputContainer: {
    flexDirection: 'row',
    width: moderateScale(260),
    height: verticalScale(53),
    borderWidth: 1,
    borderColor: colors.neutral,
    borderRadius: moderateScale(50),
    alignItems: 'center',
    paddingHorizontal: scale(13),
    // paddingBottom: verticalScale(10),
    // marginBottom: scale(15)
    // marginBottom: moderateScale(20)
  },
  commonStyle: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  smallVerticalLine: {
    height: moderateScale(35),
    borderWidth: 1,
    borderColor: colors.neutral,
    marginLeft: scale(12),
  },
  textWriting: {
    flex: 1,
    paddingHorizontal: scale(11),
    fontSize: textScale(14),
    fontWeight: '600',
    color: colors.black,
  },
  imageIconStyle: {
    width: moderateScale(16),
    height: moderateScale(16),
    // marginBottom: scale(15)
  },
  sendContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(50),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(15),
    marginBottom: scale(10),
  },
  sendImage: {
    width: moderateScale(20),
    height: moderateScale(20),
    tintColor: colors.white,
  },
  deliveryAddressBox: {
    width: moderateScale(325),
    height: moderateScale(442),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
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
  profileImages: {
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
  writeReviewContainer: {
    width: moderateScale(325),
    padding: 20,
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    alignSelf: 'center',
    marginTop: verticalScale(35),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
    alignItems: 'flex-start',
  },
  writeReview: {
    color: '#000',
  },
  buttonContainer: {
    height: moderateScale(50),
    width: moderateScale(325),
    borderRadius: moderateScale(30),
    backgroundColor: colors.mainRed,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: verticalScale(35),
  },
  submitText: {
    fontSize: textScale(16),
    fontWeight: '700',
    color: colors.white,
  },
  request: {
    fontSize: textScale(18),
    fontWeight: '700',
    color: colors.mainRed,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },

  // poppup guidelines style
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  // modalContainer: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   backgroundColor: 'rgba(0, 0, 0, 0.5)',
  // },
  modalContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    // padding: 20,
    borderRadius: 10,
    width: '90%',
    maxWidth: 400, // Optional: limit the maximum width on larger screens
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
  },
  title: {
    fontSize: textScale(20),
    fontWeight: 'bold',
    marginBottom: verticalScale(10),
    color: colors.mainRed,
    textAlign: 'center',
  },
  guidelineText: {
    marginBottom: verticalScale(10),
    fontSize: textScale(18),
    color: 'black',
    fontWeight: '600',
  },
  guideline: {
    marginBottom: verticalScale(10),
  },
  thankYouText: {
    marginTop: 15,
    fontStyle: 'italic',
    color: 'blue',
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: colors.mainRed,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: verticalScale(0),
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: textScale(22),
  },
  guidelineContainer: {
    marginBottom: 10,
  },
  guidelineHeading: {
    fontWeight: 'bold',
    fontSize: textScale(16),
    color: colors.mainRed,
  },

  guidelineContent: {
    marginLeft: 10, // Adjust as needed
    fontSize: textScale(12),
    color: 'black',
    fontWeight: '400',
  },
});

export default styles;
