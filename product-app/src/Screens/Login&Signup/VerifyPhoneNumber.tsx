import {View, Text, SafeAreaView, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, TextButton} from '../../Components';
import imagePath from '../../constants/imagePath';
import strings from '../../constants/lang';

import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import colors from '../../styles/colors';
import useSnackbar from '../../utils/useSnackbar';
import {getOTP, verifyOTP} from '../../redux/actions/registerAction';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

interface VerifyPhoneNumberProps {
  route: any;
}
const CELL_COUNT = 4;
const VerifyPhoneNumber: React.FC<VerifyPhoneNumberProps> = ({route}) => {
  const navigation = useNavigation();
  const dispatch: any = useDispatch();
  const {phoneNumber} = route.params;
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const {showError, showSuccess} = useSnackbar();
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  // Handlers

  const handleVerifyOTP = async () => {
    try {
      setLoading(true);
      await dispatch(verifyOTP(phoneNumber, value, navigation));
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error in handleVerifyOTP:', error);
      showError('Failed to verify OTP. Please try again later.');
    }
  };

  // Renders

  function renderCodeField() {
    return (
      <View>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={text => setValue(text)}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({index, symbol, isFocused}) => (
            <View
              key={index}
              style={[
                styles.cell,
                isFocused && styles.focusCell,
                {
                  backgroundColor: symbol
                    ? colors.mainRed
                    : isFocused
                    ? colors.focusCellBGColor
                    : colors.nonFocusCellBGColor,
                },
              ]}
              onLayout={getCellOnLayoutHandler(index)}>
              <Text
                style={[
                  styles.codeStyles,
                  {
                    color: symbol ? colors.white : colors.black,
                  },
                ]}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrow}
        label=""
      />
      <Text style={styles.verifyStyle}>{strings.VERIFY_PHONE_NUMBER}</Text>
      <Text style={styles.codeStyle}>{strings.ENTER_THE_CODE_SENT_TO}</Text>
      {renderCodeField()}
      <View style={styles.didnotReceiveCodeContainer}>
        <Text style={styles.didnotReceiveCode}>
          {strings.DIDNT_GET_THE_CODE}
        </Text>
        <TouchableOpacity
          style={styles.resendButton}
          onPress={async () => {
            console.log('testings');
            try {
              const response = await getOTP(phoneNumber);
              if (response.data) {
                showSuccess(response.data.message);
              } else {
                showError('Failed to send OTP');
              }
            } catch (e: any) {
              showError('Failed to send OTP');
            }
          }}>
          <Text style={styles.resendText}>{strings.RESEND}</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          marginTop: 40,
        }}
      />
      <TextButton
        label={strings.VERIFY}
        buttonContainerStyle={styles.buttonContainerStyle}
        labelStyle={styles.labelStyle}
        onPress={() => handleVerifyOTP()}
        loading={loading}
      />
    </SafeAreaView>
  );
};

export default VerifyPhoneNumber;
