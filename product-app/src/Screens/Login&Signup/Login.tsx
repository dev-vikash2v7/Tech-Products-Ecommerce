import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import imagePath from '../../constants/imagePath';
import strings from '../../constants/lang';
import {FloatingLabelInput} from 'react-native-floating-label-input';
import colors from '../../styles/colors';
import {TextButton} from '../../Components';
import navigationStrings from '../../constants/navigationStrings';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {getOTP, getOTPForLogin} from '../../redux/actions/registerAction';
import {moderateScale, scale, verticalScale} from '../../styles/responsiveSize';
import useSnackbar from '../../utils/useSnackbar';
import CheckBox from '@react-native-community/checkbox';

import CountryCodePicker from '../../Components/CountryCodePicker';

interface RegisterProps {
  navigation: any;
}
const Login: React.FC<RegisterProps> = ({navigation}) => {
  const [phone, setPhone] = useState<string>('');
  const [phoneCode, setPhoneCode] = useState<string>('44');
  const [loading, setLoading] = useState(false);
  const {showError, showSuccess} = useSnackbar();
  const [termsAccepted, setTermsAccepted] = useState(false);

  // dummyNumber=12055484259

  // Handlers
  const handleLogin = async () => {
    try {
      const fullPhoneNumber = `${phoneCode}${phone}`;

      setLoading(true);
      const response = await getOTPForLogin(fullPhoneNumber);
      if (response !== null) {
        setLoading(false);
        navigation.replace(navigationStrings.VERIFY_PHONE_NUMBER, {
          phoneNumber: fullPhoneNumber,
        });
        showSuccess(response.data.message);
      } else {
        setLoading(false);
      }
    } catch (err: any) {
      console.log(err);
      setLoading(false);
      showError('Failed to send the code. Please try again later.');
      // if (err) showError(err);
    }
  };

  // Renders
  function getmargin (length : number){
    switch (length) {
      case 0: return scale(50)
      case 1: return scale(60)
      case 2: return scale(70)
      case 3: return scale(80)
      case 4: return scale(90)
    }

  }


  function renderPhoneInput() {
    return (
      <View
        style={{
          position: 'relative',
        }}>
        <FloatingLabelInput
          label={strings.PHONE_NUMBER}
          value={ phone}
           hint={phone.length == 0  ? '98765-4321' : ''}
          staticLabel
          hintTextColor={colors.placeHolderTextColor}
          keyboardType="phone-pad"
          containerStyles={styles.containerStyles}
          customLabelStyles={{
            colorFocused: colors.mainRed,
            fontSizeFocused: 12,
          }}
          labelStyles={styles.labelStyles}
          inputStyles={ {marginLeft : getmargin(phoneCode.length) , color: colors.black }}
          onChangeText={value => {
            if (/^[0-9]*$/.test(value.trim())) {
              setPhone(value.trim());
            } else {
              // If input contains invalid characters, show an error message
              Alert.alert('Error', 'Invalid input. Please enter only numbers');
            }
          }}
        />
        <View style={styles.flagContainer}>
          <CountryCodePicker
            phoneCode={phoneCode}
            setPhoneCode={setPhoneCode}
          />
        </View>
      </View>
    );
  }

  function renderTermsCheckbox() {
    return (
      <View style={styles.termsCheckboxContainer}>
        <CheckBox
          value={termsAccepted}
          onValueChange={setTermsAccepted}
          style={styles.checkbox}
          tintColors={{true: colors.mainRed, false: 'grey'}}
        />
        <Text style={styles.sameTextStyle2}>
          {strings.BY_CLICKING_CONTINUE}{' '}
          <Text
            style={{color: colors.mainRed}}
            onPress={() => {
              navigation.navigate('TermsOfUse');
            }}>
            {strings.TERMS_OF_SERVICE}{' '}
          </Text>
          {strings.AND}{' '}
          <Text
            style={{color: colors.mainRed}}
            onPress={() => {
              navigation.navigate('PrivacyPolicy');
            }}>
            {strings.PRIVACY_POLICY}
          </Text>
        </Text>
      </View>
    );
  }

  function renderFooter() {
    return (
      <View>
        <Text
          style={styles.sameTextStyle}
          onPress={() => {
            navigation.navigate(navigationStrings.SIGN_UP); // UpdateProvidorDetails2 SIGN_UP
          }}>
          Already have an account?
          {'  '}
          <Text style={{color: colors.mainRed}}>Login</Text>
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAwareScrollView
      enableOnAndroid={true}
      enableAutomaticScroll
      style={styles.container}>
      <SafeAreaView style={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            resizeMode="contain"
            source={imagePath.icLogo}
            style={styles.imageStyle}
          />
        </View>
        <Text style={styles.pleaseSignIn}>{strings.PLEASE_SIGN_IN}</Text>
        {renderPhoneInput()}
        {/* {renderTermsCheckbox()} */}

        <TextButton
          label={strings.NEXT}
          buttonContainerStyle={{
            marginTop: verticalScale(40),
            height: moderateScale(50),
            marginHorizontal: scale(24),
            borderRadius: moderateScale(30),
            backgroundColor: colors.mainRed,
            opacity: phone.length ? 1 : 0.4,
          }}
          labelStyle={styles.labelStyle}
          loading={loading}
          onPress={handleLogin}
          disabled={phone.length == 0}
        />

        {/* {renderFooter()} */}
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
};

export default Login;
