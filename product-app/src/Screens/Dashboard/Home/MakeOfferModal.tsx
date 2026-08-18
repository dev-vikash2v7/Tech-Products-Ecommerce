import {
  View,
  Text,
  Animated,
  TouchableWithoutFeedback,
  Modal,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect, useRef, FC} from 'react';
import {
  height,
  moderateScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import {ProductCard, TextButton} from '../../../Components';
import colors from '../../../styles/colors';
import {imagePath, strings} from '../../../constants';
import styles from './styles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {heightToDp} from '../../../utils/responsive';

interface MakeOfferModalProps {
  isVisible?: boolean;
  onClose?: any;
  price?: string;
  onChangePrice?: any;
  onSendOffer?: any;
  productDetail?: any;
}

const MakeOfferModal: FC<MakeOfferModalProps> = ({
  isVisible,
  onClose,
  price,
  onChangePrice,
  onSendOffer,
  productDetail,
}) => {
  const modalAnimatedValue = useRef(new Animated.Value(0)).current;
  const [showMakeOfferModal, setShowMakeOfferModal] = useState(isVisible);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (showMakeOfferModal) {
      Animated.timing(modalAnimatedValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(modalAnimatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start(() => onClose());
    }
  }, [showMakeOfferModal]);

  var heightModal = isKeyboardVisible ? 750 : 570;

  const modalY = modalAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height, height - heightModal],
  });

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.transparentBlack7,
        }}>
        {/* Transparent Background */}
        <TouchableWithoutFeedback onPress={() => setShowMakeOfferModal(false)}>
          <View style={styles.transparentBackground} />
        </TouchableWithoutFeedback>
        <Animated.View
          style={[styles.mainFilter, {top: modalY, backgroundColor: 'white'}]}>
          <Image source={imagePath.icMakeOffer} style={styles.makeOffer} />
          <Text style={styles.sendOfferText}>{strings.SEND_OFFER}</Text>

          {/* Product card */}
          {/* <View> */}
          <ProductCard
            productImage={{
              uri: productDetail?.images[0],
            }}
            name={productDetail?.title}
            description={productDetail?.description}
            price={productDetail?.currencySymbol + ' ' + productDetail?.price}
          />
          {/* </View> */}

          {/* Write Amount */}

          <TextInput
            value={price}
            style={styles.textInputContainer}
            placeholder={strings.WRITE_AMOUNT}
            placeholderTextColor={colors.placeHolderTextColor}
            onChangeText={onChangePrice}
            keyboardType={'number-pad'}
          />

          {/* Apply Button */}
          <TextButton
            label={strings.SEND_OFFER}
            buttonContainerStyle={styles.buttonContainerStyle2}
            labelStyle={styles.labelStyle}
            onPress={onSendOffer}
          />
        </Animated.View>
      </View>
    </Modal>
  );
};

export default MakeOfferModal;
