import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from '../../Login&Signup/styles';
import {ButtonWithIcon, TextButton} from '../../../Components';
import imagePath from '../../../constants/imagePath';
import strings from '../../../constants/lang';
import navigationStrings from '../../../constants/navigationStrings';
import {useNavigation} from '@react-navigation/native';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import launchVeriffSDK from '../../../utils/veriff';
import {useDispatch, useSelector} from 'react-redux';
import {setIsVerified} from '../../../redux/actions/verificationAction';
import axios from 'axios';
import useSnackbar from '../../../utils/useSnackbar';
import {baseURL} from '../../../utils/ApiUtils';

interface VerifyYourselfProps {
  navigation: any;
}

const VerifyYourself: React.FC<VerifyYourselfProps> = () => {
  const dispatch: any = useDispatch();
  const state: any = useSelector((state: any) => state?.auth);
  const [loading, setLoading] = useState(false);
  const {showError, showSuccess} = useSnackbar();
  const navigation: any = useNavigation();

  const handleContinue = async () => {
    const apiUrl = `${baseURL}/veriff/get-session-id/${state.userDetails?.firstName}/${state.userDetails?.lastName}`;

    try {
      setLoading(true);

      const response = await axios.get(apiUrl, {
        headers: {
          Authorization: `Bearer ${state.access_token}`,
        },
      });
      console.log('response.data.url', response.data.url);
      if (response.data.url) {
        const resp = await launchVeriffSDK(response.data.url);
        // return;
        if (resp.success === true) {
          dispatch(setIsVerified());
          navigation.navigate(navigationStrings.MAIN_LAYOUT);
        } else {
          showError('Verification Failed');
        }
        setLoading(false);
      } else {
        showError('No URL found ');
        setLoading(false);
      }
    } catch (error) {
      console.error('There was a problem with the request:', error);
    }
  };

  // Renders

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          disabled={true}
          icon={imagePath.icArrowLeft}
          onPress={() =>
            navigation.navigate(navigationStrings.CREATING_PROFILE)
          }
          buttonContainerStyle={styles.backArrow}
          label={strings.VERIFY_YOURSELF}
          customLabelStyle={styles.verifyYourself}
        />
      </View>
    );
  }

  function renderContinueButton() {
    return (
      <TextButton
        label={strings.CONTINUE}
        buttonContainerStyle={styles.buttonContainerStyle}
        labelStyle={styles.labelStyle}
        onPress={handleContinue}
        loading={loading}
        
        
      />
    );
  }

  function renderVerify() {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Image
          source={imagePath.icConfirm}
          style={{width: moderateScale(250), height: moderateScale(250)}}
        />
        <Text
          style={{
            fontSize: textScale(30),
            color: colors.black,
            fontWeight: '600',
          }}>
          {strings.VERIFY_YOUR_ACCOUNT}
        </Text>
        <Text
          style={{
            fontSize: textScale(14),
            color: 'grey',
            textAlign: 'center',
            paddingHorizontal: scale(10),
            paddingVertical: verticalScale(10),
          }}>
          {/* {strings.VERIFYING_YOUR_ACCOUNT} */}
          {`Your security is our priority!`}
        </Text>
        <Text
          style={{
            fontSize: textScale(14),
            color: 'grey',
            textAlign: 'justify',
            paddingHorizontal: scale(24),
            paddingVertical: verticalScale(10),
          }}>
          {/* {strings.VERIFYING_YOUR_ACCOUNT} */}
          {`At TechOut, your safety and the trust you place in us are of utmost importance. We’re committed to creating a secure and reliable environment for all our users. Verifying your identity helps us achieve this goal by safeguarding you from potential scams and ensuring a positive experience throughout your journey on our platform.
  
 Rest assured that we handle your personal information with the utmost care and in accordance with industry standards and regulations. Our verification process is designed to ensure your privacy at all times; for more information
 `}
          <Text
            style={{color: colors.mainRed, textDecorationLine: 'underline'}}
            onPress={() =>
              Linking.openURL('https://www.veriff.com/privacy-notice')
            }>
            click here
          </Text>
        </Text>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderVerify()}
      {renderContinueButton()}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.replace(navigationStrings.MAIN_LAYOUT)}>
        <Text style={styles.doItLater}>{strings.ILL_DO_IT_LATER}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default VerifyYourself;
