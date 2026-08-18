
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TextInput,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, TextButton} from '../../../Components';
import {imagePath, strings} from '../../../constants';
import {useNavigation} from '@react-navigation/native';
import {Rating} from 'react-native-ratings';
import {verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {useDispatch, useSelector} from 'react-redux';
import {submitReview} from '../../../redux/actions/ReviewActions';
import moment from 'moment';
import {profilePic} from '../../../constants/constants';
import {payoutUser} from '../../../redux/actions/stripeActions';
import {checkSubscriptionValidity} from '../../../redux/actions/productAction';

const OrderReceived = () => {
  const navigation = useNavigation();
  const dispatch: any = useDispatch();
  const state = useSelector(state => state.auth);

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);

  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  useEffect(() => {
    const checkSubscription = async () => {
      try {
        const subscriptionData = await dispatch(checkSubscriptionValidity());
        console.log(subscriptionData);
        if (subscriptionData.isValid) {
          setSelectedTier(subscriptionData.currentSubscriptionId);
          setIsSubscribed(true);
        }
      } catch (error) {
        console.error('Error checking subscription validity', error);
      }
    };

    checkSubscription();
  }, [dispatch]);

  // Renders

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label="Rate and Review"
          customLabelStyle={{paddingRight: 100}}
        />
      </View>
    );
  }

  function renderProfileForReport() {
    return (
      <View style={styles.profileContainer}>
        {/* profile image */}
        <View style={styles.imageContainer}>
          <Image
            resizeMode="contain"
            source={{
              uri:
                state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
                  ? state?.currentChatRoom?.users[1]?.profileImageUrl
                    ? state?.currentChatRoom?.users[1]?.profileImageUrl
                    : profilePic
                  : state?.currentChatRoom?.users[0]?.profileImageUrl
                  ? state?.currentChatRoom?.users[0]?.profileImageUrl
                  : profilePic,
            }}
            style={styles.profileImages}
          />
        </View>
        {/* name */}
        <Text style={styles.nameOf}>
          {state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
            ? state?.currentChatRoom?.users[1]?.firstName +
              ' ' +
              state?.currentChatRoom?.users[1]?.lastName
            : state?.currentChatRoom?.users[0]?.firstName +
              ' ' +
              state?.currentChatRoom?.users[0]?.lastName}
        </Text>
        {/* member since */}
        <Text style={styles.memberSince}>
          {state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
            ? 'Member since ' +
              moment(state?.currentChatRoom?.users[1]?.createdAt).fromNow(true)
            : 'Member since ' +
              moment(state?.currentChatRoom?.users[0]?.createdAt).fromNow(true)}
        </Text>
      </View>
    );
  }

  function renderRatingStars() {
    return (
      <Rating
        type="star"
        onFinishRating={(ratingValue: number) => {
          setRating(ratingValue);
        }}
        ratingCount={5}
        startingValue={rating}
        imageSize={35}
        style={{paddingVertical: verticalScale(14)}}
      />
    );
  }

  function renderTextInput() {
    return (
      <View style={styles.writeReviewContainer}>
        <TextInput
          onChangeText={(text: string) => setReview(text)}
          value={review}
          // multiline
          placeholder={strings.WRITE_YOUR_REVIEW_HERE}
          placeholderTextColor={colors.placeHolderTextColor}
          style={styles.writeReview}
        />
      </View>
    );
  }

  const handleSubmit = async () => {
    setLoading(true);

    // Assuming state?.currentChatRoom?.offer contains the item price
    const itemPrice = state?.currentChatRoom?.offer;
    // Commission calculation based on the given formula
    let commission =
      itemPrice * (1300 / 333) + Math.pow(itemPrice / ((3 * 4.3011626) / 4), 2);

    // Check if the user is subscribed and apply discount based on the selected tier
    if (isSubscribed) {
      if (selectedTier === 2) {
        commission = commission * 0.5; // Apply 50% discount
      } else if (selectedTier === 3) {
        commission = 0; // Apply 100% discount
      }
    }

    // Deducting commission from the item price to get the amount to payout
    const amountToPayout = itemPrice - commission;

    await dispatch(
      submitReview({
        productId: state?.currentChatRoom?.product?._id,
        reviewFor: state?.currentChatRoom?.product?.userId,
        stars: rating,
        review: review,
        setLoading: () => {
          setLoading(false);
        },
        navigation: () => {
          navigation.goBack();
        },
      }),
    );
    return

    await dispatch(
      payoutUser({
        recipientAccountId:
          state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
            ? state?.currentChatRoom?.users[1]?.accountId
            : state?.currentChatRoom?.users[0]?.accountId,
        amount: amountToPayout,
        setLoading: () => {
          setLoading(false);
        },
        navigation: () => {
          // navigation.goBack();
        },
        callSubmitReview: () => {
          dispatch(
            submitReview({
              productId: state?.currentChatRoom?.product?._id,
              reviewFor: state?.currentChatRoom?.product?.userId,
              stars: rating,
              review: review,
              setLoading: () => {
                setLoading(false);
              },
              navigation: () => {
                navigation.goBack();
              },
            }),
          );
        },
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderProfileForReport()}
      {renderRatingStars()}
      {renderTextInput()}
      <TextButton
        label={strings.SUBMIT}
        onPress={() => {
          handleSubmit();
        }}
        loading={loading}
        buttonContainerStyle={styles.buttonContainer}
        labelStyle={styles.submitText}
      />
    </SafeAreaView>
  );
};

export default OrderReceived;