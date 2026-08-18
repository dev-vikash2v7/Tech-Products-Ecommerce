import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { FC, useState } from 'react';
import styles from './styles';
import {
  ButtonWithIcon,
  HistoryCard,
  PaymentCards,
  ProductCard,
} from '../../../Components';
import { constants, dummyData, imagePath, strings } from '../../../constants';
import { scale } from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import navigationStrings from '../../../constants/navigationStrings';

import { useStripe } from '@stripe/stripe-react-native';
import { createPaymentIntent } from '../../../redux/actions/stripeActions';
import { useDispatch, useSelector } from 'react-redux';
import { baseURL } from '../../../utils/ApiUtils';
import axios from 'axios';
import { Productbought } from '../../../redux/actions/productAction';
import { boostProduct } from '../../../redux/actions/bootListingActions';

interface PayBoostListingProps {
  navigation: any;
  route: any;
}

const PayBoostListing: FC<PayBoostListingProps> = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const state: any = useSelector(state => state?.auth);
  const [cards, setCards] = useState<string>('');
  const { productDetail, amount, days, discountType, discountAmount, endDate } =
    route.params;
  console.log('testig', discountAmount);

  const [paymentIntent, setPaymentIntent] = useState(null);
  const [loading, setLoading] = useState(false);

  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const onCheckout = async () => {
    // 1. Create a payment intent
    let headersList = {
      Accept: '*/*',

      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      amount: Math.floor(amount * 100),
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
    console.log('boost update');

    const gettingAllProducts = async () => {
      setLoading(true);
      await dispatch(
        getMyProducts({
          setLoading: () => setLoading(false),
        }),
      );
    };

    await dispatch(
      boostProduct({
        days: days,
        budget: amount,
        discountType: discountType,
        discountAmount: discountAmount,
        transactionId: paymentResponse,
        product: productDetail?._id,
        endDate: endDate,
        navigate: () => {
          Alert.alert('Product supercharged Successfully');
          gettingAllProducts();
          navigation.navigate(navigationStrings.MY_LISTINGS);
        },
        setLoading: () => {
          setLoading(false);
        },
      }),
    );
  };

  // Render
  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label='Supercharge Product'
        customLabelStyle={{ paddingRight: scale(100) }}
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
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {renderHeader()}
        <Text style={styles.paymentText}>{strings.PAYMENT}</Text>
        {/* {renderPaymentOptions()} */}
        <ProductCard
          productImage={{
            uri: productDetail?.images[0],
          }}
          name={productDetail?.title}
          description={productDetail?.description}
          // price={`${productDetail?.currencySymbol} ${
          //   state?.currentChatRoom?.offer
          //     ? state?.currentChatRoom?.offer
          //     : productDetail?.price
          // }`}
          price={
            state?.currentChatRoom?.offer
              ? state.currentChatRoom.offer
              : `${productDetail?.currencySymbol} ${productDetail?.price}`
          }

        />
        {/* Add Card */}
        {loading ? (
          <TouchableOpacity
            onPress={() => { }}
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
            <ActivityIndicator size="small" color={colors.white} style={{}} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              onCheckout();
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
              Pay £ {amount} now
            </Text>
            {/* <Image
              resizeMode="contain"
              source={imagePath.icAddCard}
              style={styles.addCard}
            /> */}
          </TouchableOpacity>
        )}
        {/* <Text style={[styles.paymentText, {paddingTop: 20}]}>
            {strings.HISTORY}
          </Text> */}
        {/* {renderHistoryCard()} */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PayBoostListing;
