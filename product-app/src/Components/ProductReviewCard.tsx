import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {Rating} from 'react-native-ratings';
import {profilePic} from '../constants/constants';
import navigationStrings from '../constants/navigationStrings';
import colors from '../styles/colors';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../styles/responsiveSize';
import {heightToDp} from '../utils/responsive';

interface ProductReviewCardProps {
  item?: any;
  starCount?: any;
  index?: any;
}

const ProductReviewCard: FC<ProductReviewCardProps> = ({
  item,
  starCount,
  index,
}) => {
  const navigation: any = useNavigation();
  // console.log(item);
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate(navigationStrings.REPORT_USER, {item})}
      key={index}
      style={styles.reviewBox}>
      {/* Image */}
      <View style={[styles.reviewProfileImage]}>
        <Image
          resizeMode="contain"
          source={{
            uri: item?.productId?.images
              ? item?.productId?.images[0]
                ? item?.productId?.images[0]
                : profilePic
              : profilePic,
          }}
          style={styles.imgStyle}
        />
      </View>
      {/* Name  Date  Review */}
      <View style={{flex: 1, marginLeft: scale(4)}}>
        <Text style={styles.reviewerName}>{item?.productId?.title}</Text>
        <Text style={styles.dateOfReview}>
          {moment(item?.productId?.createdAt).format('DD/MM/YYYY')}
        </Text>
        {/* Adjusting the review text container to respect the flex layout */}
        <View style={{flex: 1}}>
          <Text numberOfLines={4} style={styles.reviewText}>
            {item.review}
          </Text>
        </View>
        {/* Moving stars container into the natural document flow */}
        <View style={[styles.starsContainer, {marginTop: verticalScale(4)}]}>
          <Rating
            type="star"
            ratingCount={5}
            startingValue={ starCount}
            imageSize={12}
            isDisabled={true}
            
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // reviewBox: {
  //   flexDirection: 'row',
  //   width: moderateScale(325),
  //   // height: moderateScale(120),
  //   paddingBottom: verticalScale(20),
  //   borderRadius: moderateScale(13),
  //   backgroundColor: colors.white,
  //   marginTop: verticalScale(28),
  //   shadowColor: '#000000',
  //   shadowOffset: {width: 0, height: 4},
  //   shadowOpacity: 0.1,
  //   shadowRadius: 5,
  //   elevation: 4,
  //   alignSelf: 'center',
  //   marginBottom: 5,
  // },
  reviewBox: {
    flexDirection: 'row',
    width: moderateScale(325),
    minHeight: moderateScale(120),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    alignSelf: 'center',
    marginBottom: 5,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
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
  // starsContainer: {
  //   flexDirection: 'row',
  //   position: 'absolute',
  //   right: scale(15),
  // },
  starsContainer: {
    flexDirection: 'row',
    marginTop: verticalScale(8), // Adjusted margin to ensure it stays within the card
  },
});

export default ProductReviewCard;
