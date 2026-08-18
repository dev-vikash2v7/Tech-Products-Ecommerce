import {StyleSheet} from 'react-native';
import colors from '../../../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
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
  verifyYourself: {
    paddingRight: scale(90),
  },
  fieldsContainer: {
    marginTop: verticalScale(20),
  },
  dropDown: {
    height: moderateScale(68),
    borderWidth: 1,
    borderColor: colors.borderColor,
    marginHorizontal: scale(24),
    borderRadius: moderateScale(18),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(24),
    justifyContent: 'space-between',
  },
  dropDown2: {
    // height: moderateScale(100),
    borderWidth: 1,
    borderColor: colors.borderColor,
    marginHorizontal: scale(24),
    borderRadius: moderateScale(18),
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(20),
  },
  openDropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  downArrow: {
    width: moderateScale(10),
    height: moderateScale(10),
  },
  selectDocumentType: {
    color: colors.textBlack,
    fontSize: moderateScale(14),
    fontWeight: 'bold',
  },
  uploadDocumentContainer: {
    height: moderateScale(68),
    borderWidth: 1,
    borderColor: colors.borderColor,
    marginHorizontal: scale(24),
    borderRadius: moderateScale(18),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(24),
    justifyContent: 'space-between',
    marginTop: verticalScale(20),
  },
  uploadDocumentImage: {
    width: moderateScale(30),
    height: moderateScale(30),
  },
  documentType: {},
  confirmStyle: {
    width: moderateScale(200),
    height: moderateScale(200),
  },
  modalStyle: {
    padding: moderateScale(10),
    backgroundColor: colors.white,
    borderRadius: moderateScale(12),
    marginHorizontal: scale(16),
  },
  verifyBtnText: {
    fontWeight: '800',
    fontSize: textScale(16),
    color: colors.white,
  },
  documentImageContainer: {
    height: moderateScale(50),
    width: moderateScale(50),
    borderRadius: moderateScale(18),
    marginTop: verticalScale(20),
    marginHorizontal: scale(24),
  },
  documentImage: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(18),
  },
  buttonContainerStyle: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(10),
    height: moderateScale(50),
    marginHorizontal: scale(24),
    borderRadius: moderateScale(30),
  },
  labelStyle: {
    fontWeight: '800',
    fontSize: textScale(16),
    color: colors.white,
  },
});

export default styles;
