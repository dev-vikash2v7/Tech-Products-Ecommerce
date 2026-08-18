import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  Image,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';
import colors from '../styles/colors';
import {useSelector} from 'react-redux';
import {widthToDp} from '../utils/responsive';
import {addPoundSymbol} from '../utils/functions';

interface ProductCardProps {
  productImage: any;
  name: string;
  description: string;
  price: any;
  fromChat?: boolean;
  handleOfferAccept?: any;
  handleOfferReject?: any;
  setShowMakeOfferModal?: any;
  hideDesc?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  productImage,
  name,
  description,
  price,
  fromChat,
  handleOfferAccept,
  handleOfferReject,
  setShowMakeOfferModal,
  hideDesc,
}) => {
  const state = useSelector(state => state.auth);

  console.log(state?.currentChatRoom);

  const accepted =
    state?.currentChatRoom?.offerAccepted &&
    state?.currentChatRoom?.offerAccepted === true
      ? true
      : false;

  const rejected =
    state?.currentChatRoom?.offerRejected &&
    state?.currentChatRoom?.offerRejected === true
      ? true
      : false;

  const pending = !accepted && !rejected ? true : false;

  const isSeller =
    state?.currentChatRoom?.product?.userId === state?.userDetails?._id;

  const [offerStatus, setOfferStatus] = useState(
    accepted ? 'accepted' : rejected ? 'rejected' : 'pending',
  );

  const [buttonDisabled, setButtonDisabled] = useState(
    accepted ? true : rejected ? true : false,
  );

  const callHandleOfferAccept = async () => {
    handleOfferAccept(price);
    setOfferStatus('accepted');
    setButtonDisabled(true);
  };

  const callHandleOfferReject = async () => {
    handleOfferReject(price);
    setOfferStatus('rejected');
    setButtonDisabled(true);
  };

  return (
    <View
      style={[
        styles.productCardContainer,
        {
          height: isSeller ? moderateScale(145) : moderateScale(105),
        },
      ]}>
      <View style={styles.productHolder}>
        <Image
          resizeMode="contain"
          source={productImage}
          style={styles.productImageStyle}
        />
      </View>
      <View
        style={{
          flex: 1,
          marginHorizontal: scale(10),
          marginTop: verticalScale(10),
          width: '100%',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={styles.nameStyle}>{name}</Text>
          <Text
            style={[
              styles.priceStyle,
              {
                marginBottom: 12,
                marginRight: 12,
              },
            ]}>
            {addPoundSymbol(price)}
          </Text>
        </View>

        {!hideDesc && (
          <Text
            numberOfLines={1}
            style={[
              styles.descriptionStyle,
              {
                width: '70%',
              },
            ]}>
            {description}
          </Text>
        )}

        {fromChat && (
          <View>
            <View style={styles.statusContainer}>
              <Text
                style={[
                  styles.statusStyle,
                  {
                    backgroundColor: colors.black,
                  },
                ]}>
                {offerStatus.charAt(0).toUpperCase() + offerStatus.slice(1)}
              </Text>
            </View>
            {isSeller && (
              <View style={styles.buttonContainer}>
                {offerStatus !== 'rejected' && (
                  <TouchableOpacity
                    onPress={callHandleOfferAccept}
                    disabled={buttonDisabled}
                    style={[
                      styles.buttonStyle,
                      {
                        backgroundColor: colors.mainRed,
                        opacity:
                          buttonDisabled && offerStatus === 'accepted'
                            ? 0.5
                            : 1,
                      },
                    ]}>
                    <Text style={styles.buttonTextStyle}>Accept Offer</Text>
                  </TouchableOpacity>
                )}
                {offerStatus !== 'accepted' && (
                  <TouchableOpacity
                    onPress={callHandleOfferReject}
                    disabled={buttonDisabled}
                    style={[
                      styles.buttonStyle,
                      {
                        backgroundColor: colors.mainRed,
                        opacity:
                          buttonDisabled && offerStatus === 'rejected'
                            ? 0.5
                            : 1,
                      },
                    ]}>
                    <Text style={styles.buttonTextStyle}>Reject Offer</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productCardContainer: {
    flexDirection: 'row',
    width: moderateScale(325),
    height: moderateScale(100),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    alignSelf: 'center',
    marginTop: verticalScale(25),
  },
  productHolder: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(13),
    backgroundColor: colors.lightGrey,
    marginLeft: scale(16),
    marginTop: verticalScale(10),
  },
  productImageStyle: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(13),
  },
  nameStyle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: colors.black,
  },
  descriptionStyle: {
    fontSize: scale(13),
    color: colors.textColor,
    textAlign: 'auto',
    paddingTop: verticalScale(4),
  },
  priceStyle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: colors.black,
    marginTop: verticalScale(11),
  },
  statusContainer: {
    flexDirection: 'row',
    // marginTop: verticalScale(10),
  },
  statusStyle: {
    padding: 10,
    borderRadius: moderateScale(13),
    color: colors.white,
    // marginBottom: scale(10),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scale(10),
  },
  buttonStyle: {
    width: moderateScale(100),
    height: moderateScale(30),
    borderRadius: moderateScale(13),
    justifyContent: 'center',
    alignItems: 'center',
    // You might want to adjust padding, margin, etc., based on your layout needs
  },
  buttonTextStyle: {
    fontSize: scale(13),
    color: colors.white,
    // Add any additional styling for the button text here
  },
});

export default ProductCard;
