import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import styles from './styles';
import {
  ButtonWithIcon,
  HistoryCard,
  PaymentCards,
  ProductCard,
} from '../../../Components';
import {constants, dummyData, imagePath, strings} from '../../../constants';
import {scale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import navigationStrings from '../../../constants/navigationStrings';

import {usePlatformPay, useStripe} from '@stripe/stripe-react-native';
import {useDispatch, useSelector} from 'react-redux';
import {baseURL} from '../../../utils/ApiUtils';
import axios from 'axios';
import {
  Productbought,
  checkSubscriptionValidity,
} from '../../../redux/actions/productAction';

interface SendMoneyProps {
  navigation: any;
  route: any;
}

const SendMoney: FC<SendMoneyProps> = ({navigation, route}) => {
  const dispatch: any = useDispatch();
  const state: any = useSelector(state => state?.auth);
  const [cards, setCards] = useState<string>('');
  const {productDetail} = route.params;
  const [paymentIntent, setPaymentIntent] = useState(null);

  // console.log('user -->', state.userDetails);

  const {initPaymentSheet, presentPaymentSheet} = useStripe();
  const {isPlatformPaySupported, confirmPlatformPayPayment} = usePlatformPay();
  const [platformPayAvailable, setPlatformPayAvailable] = useState(false);

  const [isSubscribed, setIsSubscribed] = useState<boolean>(true);
  const [selectedTier, setSelectedTier] = useState(1); // Example state tracking subscription tier
  const [commission, setCommission] = useState(0);
  const [savings, setSavings] = useState(0);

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

  // useEffect(() => {
  //   calculateCommissionAndSavings();
  // }, [state?.currentChatRoom?.offer, isSubscribed, selectedTier]);

  const calculateCommissionAndSavings = (itemPrice: any) => {
    let calculatedCommission =
      itemPrice * (1300 / 333) + Math.pow(itemPrice / ((3 * 4.3011626) / 4), 2);

    let calculatedSavings = 0;
    let tierDiscount = 0; // Initialize tier discount

    const commissionRate = itemPrice / calculatedCommission;
    const commissionPercentage = commissionRate * 100;
    let commissionValue = itemPrice * commissionRate;

    console.log(isSubscribed);
    // Calculate discounts based on subscription tier
    if (isSubscribed) {
      const originalCommission = commissionValue;
      console.log('originalCommission ', commissionValue);
      if (selectedTier === 2) {
        tierDiscount = 0.5; // 50% discount for TechOut Pro
      } else if (selectedTier === 3) {
        tierDiscount = 1; // 100% discount for TechOut Ultra
      }
      commissionValue -= originalCommission * tierDiscount;
      calculatedSavings = originalCommission - commissionValue;
    }

    // Correct the commission percentage calculation
    // const commissionRate = calculatedCommission / itemPrice;
    // const commissionPercentage = commissionRate * 100; // Correctly calculate as a percentage
    // const commissionValue = itemPrice * commissionRate; // Use commissionRate directly

    return {
      calculatedCommission,
      commissionRate,
      commissionValue,
      commissionPercentage,
      calculatedSavings,
      tierDiscount,
    };
  };

  // Example usage
  // const result = calculateCommissionAndSavings(100, true, 2); // Assuming itemPrice is 100, user is subscribed, and selected Tier 2
  // console.log(result);

  // const calculateCommissionAndSavings = () => {
  //   const itemPrice = state?.currentChatRoom?.offer;
  //   let calculatedCommission =
  //     itemPrice * (1300 / 333) + Math.pow(itemPrice / ((3 * 4.3011626) / 4), 2);

  //   let calculatedSavings = 0;

  //   // Check if the user is subscribed and apply discount based on the selected tier
  //   if (isSubscribed) {
  //     const originalCommission = calculatedCommission;
  //     if (selectedTier === 2) {
  //       calculatedCommission *= 0.5; // Apply 50% discount for TechOut Pro
  //     } else if (selectedTier === 3) {
  //       calculatedCommission = 0; // Apply 100% discount for TechOut Ultra
  //     }
  //     calculatedSavings = originalCommission - calculatedCommission;
  //   }

  //   setCommission(calculatedCommission);
  //   setSavings(calculatedSavings);
  // };

  useEffect(() => {
    const checkSupport = async () => {
      const supported = await isPlatformPaySupported();
      setPlatformPayAvailable(supported);
    };

    checkSupport();
  }, []);

  const handlePlatformPay = async () => {
    let headersList = {
      Accept: '*/*',

      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      amount: Math.floor(state?.currentChatRoom?.offer * 100),
    });

    let reqOptions = {
      url: `${baseURL}/stripe/intent`,
      method: 'POST',
      headers: headersList,
      data: bodyContent,
    };

    let response: any = await axios.request(reqOptions);
    if (!response?.data?.success) {
      Alert.alert('Something went wrong, try again later');
      return;
    }

    // Define Google Pay parameters
    const googlePayParams = {
      testEnv: true, // Set to false in production
      merchantCountryCode: 'UK', // Replace with your merchant country code
      currencyCode: 'GBP', // Replace with your currency code
      merchantName: 'TechOut', // Optional, replace with your merchant name
      // Additional Google Pay configuration as required
      billingAddressConfig: {
        isRequired: false, // Set as per your requirement
        isPhoneNumberRequired: false, // Set as per your requirement
      },
      label: 'Total', // Optional, label for the total price
      amount: state?.currentChatRoom?.offer * 100, // Total price in the smallest currency unit
    };

    // Define your payment configuration
    const params = {
      amount: state?.currentChatRoom?.offer * 100, // Amount in the smallest currency unit (e.g., cents)
      currencyCode: 'GBP',
      googlePay: googlePayParams, // Include Google Pay parameters
      // Other necessary parameters
    };

    const result = await confirmPlatformPayPayment(
      response.data.paymentIntent,
      params,
    );

    if (result.error) {
      console.error('Error in Platform Pay:', result.error);
    } else {
      console.log(
        'Platform Pay payment:',
        result.paymentIntent,
        result.paymentMethod,
      );
      // Handle successful payment
    }
  };

  const onCheckout = async () => {
    // 1. Create a payment intent
    let headersList = {
      Accept: '*/*',

      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      amount: Math.floor(state?.currentChatRoom?.offer * 100),
    });

    let reqOptions = {
      url: `${baseURL}/stripe/intent`,
      method: 'POST',
      headers: headersList,
      data: bodyContent,
    };

    let response: any = await axios.request(reqOptions);
    if (!response?.data?.success) {
      Alert.alert('Something went wrong, try again later');
      return;
    }

    // 2. Initialize the Payment sheet
    const initResponse = await initPaymentSheet({
      merchantDisplayName: 'notJust.dev',
      paymentIntentClientSecret: response.data.paymentIntent,
    });
    if (initResponse.error) {
      console.log(initResponse.error);
      Alert.alert('Something went wrong, try again later');
      return;
    }

    // 3. Present the Payment Sheet from Stripe
    const paymentResponse = await presentPaymentSheet();
    if (paymentResponse.error) {
      Alert.alert(
        `Error code: ${paymentResponse.error.code}`,
        paymentResponse.error.message,
      );
      return;
    }
    // 4. If payment ok -> create the order

    await dispatch(
      Productbought({
        productId: productDetail._id,
        productBought: true,
        amount: state?.currentChatRoom?.offer,
        currency: 'GBP',
        navigation: () => {
          Alert.alert('Product Bought Successfully');
          navigation.goBack();
        },
      }),
    );
  };

  const getSubscriptionName = () => {
    switch (selectedTier) {
      case 1:
        return 'TechOut Plus';
      case 2:
        return 'TechOut Pro';
      case 3:
        return 'TechOut Ultra';
      default:
        return 'No Subscription';
    }
  };

  const renderCommissionAndSavings = () => {
    const result = calculateCommissionAndSavings(state?.currentChatRoom?.offer);
    console.log('result ==> ', result);
    const {commissionValue, calculatedSavings} = result;

    return (
      <View style={{padding: 20, paddingLeft: 35}}>
        <Text style={{color: 'black'}}>
          Subscription: {getSubscriptionName()}
        </Text>
        <Text style={{color: 'black'}}>
          Commission: £{commissionValue.toFixed(2)}
        </Text>
        <Text style={{color: 'black'}}>
          Savings: £{calculatedSavings.toFixed(2)}
        </Text>
      </View>
    );
  };

  // Render
  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={strings.SEND_MONEY}
        customLabelStyle={{paddingRight: scale(100)}}
      />
    );
  }

  function renderPaymentOptions() {
    return (
      <View>
        {constants.paymentCards.map((item, index) => {
          return (
            <PaymentCards
              icon={item.icon}
              key={`PaymentCards-${index}`}
              label={item.label}
              labelStyle={{
                color: item.id == cards ? colors.white : colors.black,
                fontSize: scale(14),
                fontFamily: 'Roboto-Regular',
                fontWeight: '700',
                marginTop: scale(18),
                marginLeft: scale(14),
              }}
              buttonContainerStyle={{
                backgroundColor:
                  item.id == cards ? colors.mainRed : colors.white,
              }}
              onPress={() => {
                setCards(item.id),
                  navigation.navigate(navigationStrings.ORDER_ITEM, {
                    productDetail,
                  });
              }}
            />
          );
        })}
      </View>
    );
  }

  function renderHistoryCard() {
    return (
      <View>
        {dummyData.History.map((item, index) => {
          return (
            <HistoryCard
              icon={item.img}
              label={item.name}
              subLabel={item.subTitle}
              status={item.status}
              price={item.price}
            />
          );
        })}
      </View>
    );
  }

  const renderPaymentButton = () => {
    if (platformPayAvailable) {
      return (
        <TouchableOpacity
          onPress={handlePlatformPay}
          style={styles.platformPayButton}>
          <Text style={styles.platformPayButtonText}>
            {Platform.OS === 'ios'
              ? 'Pay with Apple Pay'
              : 'Pay with Google Pay'}
          </Text>
        </TouchableOpacity>
      );
    } else {
      return null; // or render an alternative payment method
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {renderHeader()}
        <Text style={styles.paymentText}>{strings.PAYMENT}</Text>
        {/* {renderPaymentOptions()} */}
        <ProductCard
          productImage={{
            uri: state?.currentChatRoom?.product?.images[0],
          }}
          name={state?.currentChatRoom?.product?.title}
          description={state?.currentChatRoom?.product?.description}
          price={`${state?.currentChatRoom?.product?.currencySymbol} ${
            state?.currentChatRoom?.offer
              ? state?.currentChatRoom?.offer
              : state?.currentChatRoom?.product?.price
          }`}
        />
        {renderCommissionAndSavings()}
        {/* Add Card */}
        <TouchableOpacity
          onPress={() => {
            if (state.userDetails.isVerified) {
              onCheckout();
            } else {
              Alert.alert('User not verified');
            }
          }}
          style={[
            styles.addCardContainer,
            {
              backgroundColor: colors.mainRed,
              justifyContent: 'center',
              flex: 1,
              flexDirection: 'row',
              borderRadius: 10,
            },
          ]}
          activeOpacity={0.8}>
          <Text
            style={{
              color: colors.white,
              fontSize: scale(14),
              fontFamily: 'Roboto-Regular',
              fontWeight: '700',
              marginTop: scale(18),
              // marginLeft: scale(14),
            }}>
            Pay £{state?.currentChatRoom?.offer} now
          </Text>
          {/* <Image
            resizeMode="contain"
            source={imagePath.icAddCard}
            style={styles.addCard}
          /> */}
        </TouchableOpacity>

        {renderPaymentButton()}

        {/* <Text style={[styles.paymentText, {paddingTop: 20}]}>
          {strings.HISTORY}
        </Text> */}
        {/* {renderHistoryCard()} */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SendMoney;
