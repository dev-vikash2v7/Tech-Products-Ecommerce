import {
  Button,
  SafeAreaView,
  StyleSheet,
  View,
  ScrollView,
  Alert,
} from 'react-native';
import CustomCard from '../../../Components/CustomCard';
import navigationStrings from '../../../constants/navigationStrings';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import styles from './styles';
import {useEffect, useState} from 'react';
import colors from '../../../styles/colors';
import {useDispatch, useSelector} from 'react-redux';
import {baseURL} from '../../../utils/ApiUtils';
import axios from 'axios';
import {useStripe} from '@stripe/stripe-react-native';
import {
  checkSubscriptionValidity,
  subscribeUser,
} from '../../../redux/actions/productAction';

interface MyTierProps {
  navigation: any;
}

interface SubscriptionTier {
  id: string;
  title: string;
  content: string;
  price: string;
}

const subscriptionTiers: SubscriptionTier[] = [
  {
    id: '65d77553641db01b7002812b',
    title: 'TechOut Plus - £3.99pm',
    content:
      '-Monthly Boost/Supercharge Budget of £4\n-Option to add video to your listing\n-Priority Customer Support',
    price: '£3.99pm',
  },
  {
    id: '65d77589641db01b70028131',
    title: 'TechOut Pro - £7.99pm',
    content:
      '-Monthly Boost/Supercharge Budget of £8\n-Option to add video to your listing\n-Priority Customer Support\n-50% Discounted Processing Fees',
    price: '£7.99pm',
  },
  {
    id: '65d775a1641db01b70028133',
    title: 'TechOut Ultra - £14.99pm',
    content:
      '-Monthly Boost/Supercharge Budget of £15\n-Option to add video to your listing\n-Priority Customer Support\n-100% Discounted Processing Fees\n-Free Sponsored Posting On Social Media',
    price: '£14.99pm',
  },
];

const TechoutTiers: React.FC<MyTierProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const {initPaymentSheet, presentPaymentSheet} = useStripe();

  function selectTier(tier: string) {
    setSelectedTier(tier);
  }

  useEffect(() => {
    const checkSubscription = async () => {
      try {
        const subscriptionData = await dispatch(checkSubscriptionValidity());

        if (subscriptionData.isValid) {
          setSelectedTier(subscriptionData.currentSubscriptionId._id);
          setIsSubscribed(true);
        } else {
          // If no valid subscription is found, select "TechOut Plus" by default
          setSelectedTier('65d77553641db01b7002812b');
        }
      } catch (error) {
        console.error('Error checking subscription validity', error);
        // In case of error, also default to "TechOut Plus"
        setSelectedTier('65d77553641db01b7002812b');
      }
    };

    checkSubscription();
  }, [dispatch]);

  // useEffect(() => {
  //   const checkSubscription = async () => {
  //     try {
  //       const subscriptionData = await dispatch(checkSubscriptionValidity());
  //       console.log('subscriptionData :: ' , subscriptionData);

  //       if (subscriptionData.isValid) {
  //         setSelectedTier(subscriptionData.currentSubscriptionId);
  //         setIsSubscribed(true);
  //       }
  //     } catch (error) {
  //       console.error('Error checking subscription validity', error);
  //     }
  //   };

  //   checkSubscription();
  // }, [dispatch]);

  const onCheckout = async () => {
    if (selectedTier === null) {
      Alert.alert(
        'No tier selected',
        'Please select a subscription tier first.',
      );
      return;
    }

    // Find the selected tier details
    const selectedTierDetails = subscriptionTiers.find(
      tier => tier.id === selectedTier,
    );
    if (!selectedTierDetails) {
      Alert.alert('Tier not found', 'The selected tier could not be found.');
      return;
    }

    // Assuming the amount is in pounds and needs to be converted to the smallest unit (pence)
    const amountInPence = Math.floor(
      parseFloat(selectedTierDetails.price.replace('£', '')) * 100,
    );

    // 1. Create a payment intent
    let headersList = {
      Accept: '*/*',

      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      amount: amountInPence,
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
      merchantDisplayName: 'TechOut',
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
      subscribeUser({
        subscriptionId: selectedTierDetails.id,
        navigation: () => {
          Alert.alert(
            'Subscription Successful',
            'You have successfully subscribed to the tier.',
          );
          navigation.goBack();
        },
      }),
    );
  };

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label="Select your TechOut Tier"
          customLabelStyle={{paddingRight: 120}}
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView style={styles.scrollViewStyle}>
        {subscriptionTiers.map(tier => (
          <CustomCard
            key={tier.id}
            title={tier.title}
            content={tier.content}
            onPress={() => selectTier(tier.id)}
            isSelected={selectedTier === tier.id}
          />
        ))}
        {selectedTier && (
          <View style={styles.buttonContainer}>
            <Button
              title={isSubscribed ? 'Change Subscription' : 'Continue'}
              color={colors.mainRed}
              onPress={onCheckout}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TechoutTiers;
