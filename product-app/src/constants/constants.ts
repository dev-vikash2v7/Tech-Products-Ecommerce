import {useNavigation} from '@react-navigation/native';
import imagePath from './imagePath';
import strings from './lang';
import navigationStrings from './navigationStrings';

export const profilePic =
  'https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg';
export const placeholderProduct =
  'https://scotturb.com/wp-content/uploads/2016/11/product-placeholder.jpg';
const onboarding_screens = [
  {
    id: 1,
    backgroundImage: imagePath.icOnBoarding1,
    title: strings.TRUSTED_TRADES_OF_MIND,
    description: strings.BUY_AND_SELL_WITH_CONFIDENCE,
  },
  {
    id: 2,
    backgroundImage: imagePath.icOnBoarding2,
    title: strings.FROM_OLD_TO_GOLD,
    description: strings.WHETHER_YOU_WANT_TO_GRAB,
  },
  {
    id: 3,
    backgroundImage: imagePath.icOnBoarding3,
    title: strings.TECH_OUT_YOUR_LIFE,
    description: strings.GET_THE_PHONE_TABLET,
  },
];

const bottom_tabs = [
  {
    id: 0,
    label: navigationStrings.HOME,
  },
  {
    id: 1,
    label: navigationStrings.CHATS,
  },
  {
    id: 2,
    label: navigationStrings.SETTINGS,
  },
  {
    id: 3,
    label: navigationStrings.PROFILE,
  },
];

const document_type = [
  {
    id: 0,
    label: strings.PASSPORT,
  },
  {
    id: 1,
    label: strings.DRIVERS_LICENSE,
  },
  {
    id: 2,
    label: strings.NATIONAL_ID,
  },
];

const tags = [
  {
    id: '1',
    label: strings.HIGH_TO_LOW,
  },
  {
    id: '2',
    label: strings.LOW_TO_HIGH,
  },
  // {
  //   id: '3',
  //   label: strings.RATING,
  // },
  {
    id: '4',
    label: strings.UPLOAD_DATE,
  },
];

const paymentCards = [
  {
    id: '1',
    label: strings.CREDIT_CARD,
    icon: imagePath.icCredit,
  },
  {
    id: '2',
    label: strings.DEBIT_CARD,
    icon: imagePath.icCard,
  },
  {
    id: '3',
    label: strings.GOOGLE_PAY,
    icon: imagePath.icGoogle,
  },
  {
    id: '4',
    label: strings.APPLE_PAY,
    icon: imagePath.icApple,
  },
];

const profileItems = [
  {
    id: '1',
    label: strings.MY_LISTINGS,
    icon: imagePath.icCategory,
  },
  {
    id: '2',
    label: strings.MY_PURCHASES,
    icon: imagePath.icShopping,
  },
  {
    id: '3',
    label: strings.MY_FAVOURITE,
    icon: imagePath.icHeartProfile,
  },
  {
    id: '4',
    label: strings.MY_REVIEWS,
    icon: imagePath.icReviewProfile,
  },
  {
    id: '5',
    label: strings.MY_TIER,
    icon: imagePath.icReviewProfile,
  },
  // {
  //   id: '6',
  //   label: strings.MY_GUIDENCE,
  //   icon: imagePath.icReviewProfile,
  // },

];

// const settingItems = [
//   {
//     id: '1',
//     label: strings.CONTACT_US,
//     icon: imagePath.icMobile,
//   },
//   {
//     id: '2',
//     label: strings.HELP,
//     icon: imagePath.icTerms,
//   },
//   {
//     id: '3',
//     label: strings.TERM_OF_USE,
//     icon: imagePath.icTerms,
//   },
//   {
//     id: '4',
//     label: strings.LOGOUT,
//     icon: imagePath.icLogout,
//   },
// ];

const helpPortal = [
  {
    id: '1',
    label: strings.HOW_LONG,
  },
  {
    id: '2',
    label: strings.MY_SELLER,
  },
  {
    id: '3',
    label: strings.I_WANT_TO_CANCEL,
  },
  {
    id: '4',
    label: strings.PROBLEM,
  },
  {
    id: '5',
    label: strings.REPORT_USER,
  },
  {
    id: '6',
    label: strings.CANCEL_DEAL,
  },
];

const reportUser = [
  {
    id: '1',
    label: strings.UNRESPONSIVE_USER,
  },
  {
    id: '2',
    label: strings.INAPPROPRIATE_BEHAVIOUR,
  },
  {
    id: '3',
    label: strings.POSSIBLE_SCAMMER,
  },
  {
    id: '4',
    label: strings.OTHER,
  },
];
export default {
  onboarding_screens,
  bottom_tabs,
  tags,
  paymentCards,
  profileItems,
  // settingItems,
  helpPortal,
  reportUser,
  document_type,
};
