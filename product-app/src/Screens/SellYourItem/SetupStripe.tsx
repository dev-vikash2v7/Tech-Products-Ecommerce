import {View, Text, SafeAreaView, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, TextButton} from '../../Components';
import {imagePath, strings} from '../../constants';
import navigationStrings from '../../constants/navigationStrings';
import {scale} from '../../styles/responsiveSize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  enableStripe,
  updateUserWithAccountId,
} from '../../redux/actions/callStripe';
import {useDispatch, useSelector} from 'react-redux';
import {updateUserProfile} from '../../redux/actions/registerAction';

interface SetUpStripeProps {
  navigation: any;
}

const SetUpStripe: React.FC<SetUpStripeProps> = ({navigation}) => {
  const state = useSelector(state => state?.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [accountId, setAccountId] = useState(
    state?.userDetails?.accountID ? state?.userDetails?.accountID : '',
  );

  const user: any = useSelector((state: any) => state?.auth?.userDetails);

  // Handlers
  const connectStripe = async () => {
    console.log('tete');

    try {
      setLoading(true);

      if (accountId) {
        const response = await enableStripe(user?.email, accountId);
        console.log('test if ', response);

        if (response) {
          const accountId = response.account.id;
          await dispatch(updateUserProfile({accountId: accountId}));
          // setAccountId(responseOfUser.accountId);

          navigation.navigate(navigationStrings.STRIPE_WEB_VIEW, {
            stripeLink: response.accountLinks.url,
          });
        }
      } else {
        const response = await enableStripe(user?.email, null);
        console.log('test else ', response);

        if (response) {
          const accountId = response.account.id;
          await dispatch(updateUserProfile({accountId: accountId}));
          // const responseOfUser = await updateUserWithAccountId(accountId);
          // setAccountId(responseOfUser.accountId);

          navigation.navigate(navigationStrings.STRIPE_WEB_VIEW, {
            stripeLink: response.accountLinks.url,
          });
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Error while connecting to Stripe:', error);
      setLoading(false);
    }
  };
  // Renders

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.SETUP_STRIPE}
          customLabelStyle={{paddingRight: scale(110)}}
        />
      </View>
    );
  }

  function renderStripeBox() {
    return (
      <View style={styles.stripeBox}>
        {/* Stripe Logo */}
        <Image
          resizeMode="contain"
          source={imagePath.icStripeLogo}
          style={styles.logoStyle}
        />
        {/* Stripe Text */}
        <Text style={styles.connectStripe}>{strings.CONNECT_TO_STRIPE}</Text>
        <Text style={styles.smallText}>{strings.BEFORE_YOU_CAN_LIST}</Text>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderStripeBox()}
      <TextButton
        label={strings.CONNECT}
        buttonContainerStyle={styles.buttonContainerStyle}
        labelStyle={styles.labelStyle}
        onPress={connectStripe}
        loading={loading}
      />
    </SafeAreaView>
  );
};

export default SetUpStripe;
