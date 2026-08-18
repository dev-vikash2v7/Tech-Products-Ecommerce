import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../styles/responsiveSize';
import colors from '../styles/colors';
import {imagePath, strings} from '../constants';
import TextButton from './TextButton';
import navigationStrings from '../constants/navigationStrings';
import {useNavigation} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useDispatch, useSelector} from 'react-redux';
import {socket} from '../services/store/SocketIO';
import ImageView from 'react-native-image-viewing';
import {sendMessageAction} from '../redux/actions/MessageActions';

interface MessageListProps {
  key: number;
  time: string;
  message: string;
  isLeft: boolean;
  keyOfCard: string;
  price?: string;
  modalLoading?: any;
  modalVisible?: boolean;
  addressSent?: boolean;
  mediaUrl?: string;
  handleSendDeliveryAddress?: any;
  street?: string;
  city?: string;
  zipCode?: string;
  country?: string;
  phoneNumber?: string;
  province?: string;
  tracking?: string;
  countryCallingCode?: string;
  handleStreet?: any;
  setStreet?: any;
  handleCity?: any;
  handleZipCode?: any;
  handleCountry?: any;
  handlePhoneNumber?: any;
  handleProvince?: any;
  handleTracking?: any;
  handleCountryCallingCode?: any;
  issue?: string;
  handleOfferAccept?: any;
  handleOfferReject?: any;
  offerAcceptedProp?: any;
  handleItemSent?: any;
  item?: any;
  offerRejectedProp?: any;
  setModalVisible?: any;
  offerStatus?: any;
}

const MessageList: FC<MessageListProps> = ({
  key,
  time,
  message,
  addressSent,
  isLeft,
  keyOfCard,
  price,
  modalLoading,
  modalVisible,
  mediaUrl,
  street,
  city,
  zipCode,
  country,
  phoneNumber,
  province,
  tracking,
  countryCallingCode,
  handleStreet,
  setStreet,
  handleCity,
  handleZipCode,
  handleCountry,
  handlePhoneNumber,
  handleProvince,
  handleTracking,
  handleCountryCallingCode,
  handleSendDeliveryAddress,
  issue,
  handleOfferReject,
  handleOfferAccept,
  offerAcceptedProp,
  handleItemSent,
  item,
  offerRejectedProp,
  setModalVisible,
  offerStatus,
}) => {
  const state = useSelector(state => state?.auth);
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [offerAccepted, setOfferAccepted] = useState(
    offerAcceptedProp ? offerAcceptedProp : false,
  );
  const [visible, setIsVisible] = useState(false);
  const [offerRejected, setOfferRejected] = useState(
    offerRejectedProp ? offerRejectedProp : false,
  );
  const [paymentDone, setPaymentDone] = useState(
    state?.currentChatRoom?.product?.productBought
      ? state?.currentChatRoom?.product?.productBought
      : false,
  );

  const dispatch: any = useDispatch();

  const deliveryDetails =
    state?.currentChatRoom?.latestMessage?.deliveryDetails;

  // console.log(deliveryDetails);

  const sellerId = state?.currentChatRoom?.product?.userId;
  const seller = state?.currentChatRoom?.users?.find(
    user => user._id === sellerId,
  );
  const buyer = state?.currentChatRoom?.users?.find(
    user => user._id !== sellerId,
  );

  // console.log('hello ', state?.currentChatRoom);

  const [openDeliveryAddress, setOpenDeliveryAddress] = useState(false);
  const [openItemOnItsWay, setOpenItemOnItsWay] = useState(false);
  const [openRefundCard, setOpenRefundCard] = useState(false);

  const [address1, setAddress1] = useState<string>('');
  const [address2, setAddress2] = useState<string>('');

  const navigation: any = useNavigation();

  useEffect(() => {
    // Combine address1 and address2
    const combinedAddress = `${address1} ${address2}`.trim();
    setStreet(combinedAddress);
  }, [address1, address2]);

  // Handlers

  const isOnLeft: any = (type: string) => {
    if (isLeft && type === 'container') {
      return {
        alignSelf: 'flex-start',
        backgroundColor: colors.lightGrey,
        borderBottomLeftRadius: scale(0),
      };
    } else if (isLeft && type === 'message') {
      return {
        color: colors.black,
      };
    } else if (!isLeft && type === 'time') {
      return {
        color: colors.lightGrey2,
      };
    } else {
      return {
        borderBottomRightRadius: scale(0),
      };
    }
  };

  // Helpers

  function renderDeliveryAddress() {
    return (
      <View style={styles.centeredView}>
        <Modal animationType="slide" transparent={true} visible={modalVisible}>
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            style={{flex: 1, marginTop: verticalScale(130)}}>
            <View style={styles.modalView}>
              {/* Header */}
              <View style={styles.headerContainer}>
                {/* Truck Image */}
                <Image
                  resizeMode="contain"
                  source={imagePath.icTruck}
                  style={styles.imageTruck}
                />
                {/* Delivery Text */}
                <View style={{flex: 1}}>
                  <Text style={styles.deliveryText}>Delivery Address</Text>
                </View>

                {/* Icon */}
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(!modalVisible);
                  }}>
                  <Text
                    style={{
                      color: colors.mainRed,
                      fontWeight: 'bold',
                    }}>
                    X
                  </Text>
                  {/* <Image
                    resizeMode="contain"
                    source={imagePath.icForwardCap}
                    style={styles.forwardCap}
                  /> */}
                </TouchableOpacity>
              </View>

              {/* TextInputs */}

              {/* <View> */}

              <TextInput
                value={address1}
                onChangeText={setAddress1}
                style={styles.textInput}
                placeholder={strings.STREET}
                placeholderTextColor={colors.placeHolderTextColor}
              />
              <TextInput
                value={address2}
                onChangeText={setAddress2}
                style={styles.textInput}
                placeholder={strings.STREET2}
                placeholderTextColor={colors.placeHolderTextColor}
              />
              <TextInput
                value={city}
                onChangeText={handleCity}
                style={styles.textInput}
                placeholder={strings.CITY}
                placeholderTextColor={colors.placeHolderTextColor}
              />
              {/* <TextInput
                value={tracking}
                onChangeText={handleTracking}
                style={styles.textInput}
                placeholder={strings.TRACKING}
                placeholderTextColor={colors.placeHolderTextColor}
              /> */}
              {/* <TextInput
                value={phoneNumber}
                onChangeText={handlePhoneNumber}
                style={styles.textInput}
                placeholder={strings.PHONE_NUMBER}
                placeholderTextColor={colors.placeHolderTextColor}
              /> */}
              <TextInput
                value={zipCode}
                onChangeText={handleZipCode}
                style={styles.textInput}
                placeholder={strings.ZIP_CODE}
                placeholderTextColor={colors.placeHolderTextColor}
              />
              {/* <TextInput
                value={countryCallingCode}
                onChangeText={handleCountryCallingCode}
                style={styles.textInput}
                placeholder={strings.COUNTRY_CALLING_CODE}
                placeholderTextColor={colors.placeHolderTextColor}
              />
              <TextInput
                value={country}
                onChangeText={handleCountry}
                style={styles.textInput}
                placeholder={strings.COUNTRY}
                placeholderTextColor={colors.placeHolderTextColor}
              /> */}

              {/* </View> */}

              {/* Send Button */}
              <TouchableOpacity
                onPress={handleSendDeliveryAddress}
                // onPress={() => {
                //   navigation.navigate(navigationStrings.SEND_MONEY, {
                //     productDetail: state?.currentChatRoom?.product,
                //   });
                // }}
                style={styles.sendButton}>
                <Text style={styles.sendStyle}>{strings.SEND}</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
        </Modal>
      </View>
    );
  }

  function renderCloseDeliveryAddress() {
    return (
      <TouchableOpacity
        style={styles.addressSentContainer}
        onPress={() => setOpenDeliveryAddress(true)}>
        {/* Truck Image */}
        <Image
          resizeMode="contain"
          source={imagePath.icTruck}
          style={styles.imageTruck}
        />
        {/* Delivery Text */}
        <View style={{flex: 1}}>
          <Text style={styles.deliveryText}>{strings.DELIVERY_ADDRESS}</Text>
        </View>

        {/* Icon */}
        <TouchableOpacity onPress={() => setOpenDeliveryAddress(true)}>
          <Image
            resizeMode="contain"
            source={imagePath.icDownArrow}
            style={styles.forwardCap}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  function renderCloseItemOnItsWay() {
    return (
      <View style={styles.itemOnItsWayWhenClose}>
        {/* Truck Image */}
        <Image
          resizeMode="contain"
          source={imagePath.icTruck}
          style={styles.imageTruck}
        />
        {/* Delivery Text */}
        <View style={{flex: 1}}>
          <Text style={styles.deliveryText}>
            {strings.YOUR_ITEMS_ALREADY_ON_ITS_WAY}
          </Text>
        </View>

        {/* Icon */}
        <TouchableOpacity onPress={() => setOpenItemOnItsWay(true)}>
          <Image
            resizeMode="contain"
            source={imagePath.icDownArrow}
            style={styles.forwardCap}
          />
        </TouchableOpacity>
      </View>
    );
  }

  function renderOpenDeliveryAddress() {
    return (
      <TouchableOpacity
        style={styles.addressSentContainerWhenOpen}
        onPress={() => setOpenDeliveryAddress(false)}>
        <View
          style={[
            styles.headerContainer,
            {
              marginHorizontal: 0,
              marginVertical: 0,
              marginBottom: verticalScale(10),
            },
          ]}>
          {/* Truck Image */}
          <Image
            resizeMode="contain"
            source={imagePath.icTruck}
            style={styles.imageTruck}
          />
          {/* Delivery Text */}
          <View style={{flex: 1}}>
            <Text style={styles.deliveryText}>{strings.DELIVERY_ADDRESS}</Text>
          </View>

          {/* Icon */}
          <TouchableOpacity onPress={() => setOpenDeliveryAddress(false)}>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.forwardCap}
            />
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.boldStyle}>
            {strings.STREET}:<Text style={styles.lightStyle}> {street}</Text>
          </Text>
          <Text style={styles.boldStyle}>
            {strings.CITY}:<Text style={styles.lightStyle}> {city}</Text>
          </Text>
          {/* <Text style={styles.boldStyle}>
            {strings.PHONE_NUMBER}:
            <Text style={styles.lightStyle}> {phoneNumber}</Text>
          </Text> */}
          <Text style={styles.boldStyle}>
            {strings.ZIP_CODE}:<Text style={styles.lightStyle}> {zipCode}</Text>
          </Text>
          <Text style={styles.boldStyle}>
            {strings.COUNTRY_CALLING_CODE}:
            <Text style={styles.lightStyle}> {countryCallingCode}</Text>
          </Text>
          <Text style={styles.boldStyle}>
            {strings.COUNTRY}:<Text style={styles.lightStyle}> {country}</Text>
          </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(navigationStrings.MY_GUIDENCE);
            }}
            style={[
              {
                marginLeft: scale(1),
              },
            ]}>
            <Text
              style={{
                color: colors.mainRed,
              }}>
              Delivery Guidelines
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            marginTop: verticalScale(20),
            // center
            justifyContent: 'center',
          }}>
          {/* button send now */}
          {state?.currentChatRoom?.product?.userId ==
          state?.userDetails?._id ? (
            state?.currentChatRoom?.latestMessage?.orderSent ? (
              <Text style={{color: colors.mainRed}}>
                {seller?.firstName} has sent your item
              </Text>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setShowTrackingModal(true);
                }}
                style={[
                  styles.buttonStyle,
                  {
                    backgroundColor: colors.mainRed,
                    marginLeft: scale(15),
                  },
                ]}>
                <Text style={{color: colors.white}}>Item sent</Text>
              </TouchableOpacity>
            )
          ) : null}
        </View>
      </TouchableOpacity>
    );
  }






  
  function renderOpenItemOnItsWay() {
    // Get today's date
    const today = new Date();
    // Tomorrow's date
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    // Day after tomorrow's date
    const dayAfterTomorrow = new Date(today);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);

    // Format dates as dd/mm/yyyy
    const format = date => date.toLocaleDateString('en-GB');

    const orderReceived = state?.currentChatRoom?.latestMessage?.orderReceived;
    // console.log('Order ==> ', orderReceived);

    return (
      <View style={styles.itemOnItsWayWhenOpen}>
        <View
          style={[
            styles.headerContainer,
            {
              marginHorizontal: 0,
              marginVertical: 0,
              marginBottom: verticalScale(10),
            },
          ]}>
          {/* Truck Image */}
          <Image
            resizeMode="contain"
            source={imagePath.icTruck}
            style={styles.imageTruck}
          />
          {/* Delivery Text */}
          <View style={{flex: 1}}>
            <Text style={styles.deliveryText}>
              {strings.YOUR_ITEMS_ALREADY_ON_ITS_WAY}
            </Text>
          </View>

          {/* Icon */}
          <TouchableOpacity onPress={() => setOpenItemOnItsWay(false)}>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.forwardCap}
            />
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.dummyText}>
            {seller?.firstName} has sent your item so it should arrive between
            {` ${format(tomorrow)} and ${format(dayAfterTomorrow)}.`}
          </Text>
          <Text style={[styles.dummyText, {marginTop: verticalScale(15)}]}>
            Once you have it, please confirm that everything is ok with it.
          </Text>
          {!orderReceived ? (
            <TextButton
              onPress={async () => {
                const newMessage = {
                  time: new Date().toLocaleTimeString(),
                  user: {_id: state?.userDetails?._id},
                  sender_id: state?.userDetails?._id,
                  text: '',
                  room: state?.currentChatRoom?._id,
                  orderSent: true,
                  orderReceived: true,
                };
                socket.emit('msg send', newMessage);

                await dispatch(
                  sendMessageAction({
                    chatId: state?.currentChatRoom?._id,
                    content: message.trim(),
                    price: price,
                    mediaUrl: '',
                    orderSent: true,
                    orderReceived: true,
                    deliveryDetails: deliveryDetails,
                  }),
                );

                navigation.navigate(navigationStrings.ORDER_RECEIVED);
              }}
              buttonContainerStyle={styles.buttonStyleOrderReceived}
              label={strings.ORDER_RECEIVED}
              labelStyle={styles.orderReceived}
            />
          ) : (
            <Text
              style={{color: colors.mainRed, alignSelf: 'center', padding: 10}}>
              Order received
            </Text>
          )}

          <TouchableOpacity
            onPress={() =>
              navigation.navigate(navigationStrings.HAVE_AN_ISSUE, {
                item: state?.currentChatRoom,
                key: 'productDetail',
              })
            }>
            <Text style={styles.issueTextStyle}>{strings.I_HAVE_AN_ISSUE}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  function renderCloseRefundCard() {
    return (
      <View style={styles.itemOnItsWayWhenClose}>
        {/* Truck Image */}
        <Image
          resizeMode="contain"
          source={imagePath.icTruck}
          style={styles.imageTruck}
        />
        {/* Delivery Text */}
        <View style={{flex: 1}}>
          <Text style={styles.deliveryText}>has requested for a Refund</Text>
        </View>

        {/* Icon */}
        <TouchableOpacity onPress={() => setOpenRefundCard(true)}>
          <Image
            resizeMode="contain"
            source={imagePath.icDownArrow}
            style={styles.forwardCap}
          />
        </TouchableOpacity>
      </View>
    );
  }

  function renderOpenRefundCard() {
    return (
      <View style={styles.itemOnItsWayWhenOpen}>
        <View
          style={[
            styles.headerContainer,
            {
              marginHorizontal: 0,
              marginVertical: 0,
              marginBottom: verticalScale(10),
            },
          ]}>
          {/* Truck Image */}
          <Image
            resizeMode="contain"
            source={imagePath.icTruck}
            style={styles.imageTruck}
          />
          {/* Delivery Text */}
          <View style={{flex: 1}}>
            <Text style={styles.deliveryText}>
              Mathew P. has requested for a Refund
            </Text>
          </View>

          {/* Icon */}
          <TouchableOpacity onPress={() => setOpenRefundCard(false)}>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.forwardCap}
            />
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.dummyText}>
            {buyer?.firstName} has sent your request for refund
          </Text>
          <Text style={[styles.dummyText, {marginTop: verticalScale(15)}]}>
            Once you have it, please confirm that everything is ok with it.
          </Text>
          <TextButton
            onPress={() =>
              navigation.navigate(navigationStrings.ORDER_RECEIVED)
            }
            buttonContainerStyle={styles.buttonStyleOrderReceived}
            label="Order Return"
            labelStyle={styles.orderReceived}
          />
        </View>
      </View>
    );
  }

  const callHandleOfferAccept = async () => {
    handleOfferAccept(price);
    setOfferAccepted(true);
  };
  const callHandleOfferReject = async () => {
    handleOfferReject(price);
    setOfferRejected(true);
  };

  // Renderers

  function renderOfferCard() {
    if (offerStatus === 'cancelled') {
      return (
        <View style={{}}>
          {paymentDone ? (
            <Text style={styles.textStyle}>
              {strings.PAYMENT_HAS_BEEN_MADE}
            </Text>
          ) : (
            <Text style={styles.textStyle}>
              {state?.currentChatRoom?.product?.title}
            </Text>
          )}

          <Text style={styles.textStyle2}>{strings.ASKING_PRICE}</Text>

          <Text style={[styles.textStyle, {paddingTop: verticalScale(10)}]}>
            £{price}
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={() => {
                // callHandleOfferReject();
              }}
              style={[
                styles.buttonStyle,
                {
                  backgroundColor: offerAccepted
                    ? colors.mainRed
                    : colors.black,
                  // marginLeft: scale(15),
                },
              ]}>
              <Text style={styles.textStyle3}>Offer Cancelled</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return (
      <View style={{}}>
        {paymentDone ? (
          <Text style={styles.textStyle}>{strings.PAYMENT_HAS_BEEN_MADE}</Text>
        ) : (
          <Text style={styles.textStyle}>
            {state?.currentChatRoom?.product?.title}
          </Text>
        )}

        <Text style={styles.textStyle2}>{strings.ASKING_PRICE}</Text>

        <Text style={[styles.textStyle, {paddingTop: verticalScale(10)}]}>
          £{price}
        </Text>

        <View style={styles.buttonContainer}>
          {paymentDone ? (
            <TouchableOpacity
              disabled={addressSent ? true : false}
              onPress={() => {
                if (!deliveryDetails) {
                  modalLoading();
                }
              }}
              style={[
                styles.deliveryContainer,
                {opacity: addressSent ? 0.3 : 1},
              ]}>
              {deliveryDetails ? (
                <Text style={styles.textStyle3}>{strings.ADDRESS_SENT}</Text>
              ) : (
                <Text style={styles.textStyle3}>
                  {strings.ENTER_DELIVERY_ADDRESS}
                </Text>
              )}
            </TouchableOpacity>
          ) : (
            <>
              {offerAccepted && (
                <>
                  {state?.currentChatRoom?.product?.userId !=
                  state?.userDetails?._id ? (
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate(navigationStrings.SEND_MONEY, {
                          productDetail: state?.currentChatRoom?.product,
                        });
                        setPaymentDone(true);
                      }}
                      style={[
                        styles.buttonStyle,
                        {
                          backgroundColor: offerAccepted
                            ? colors.mainRed
                            : colors.black,
                          marginLeft: scale(15),
                        },
                      ]}>
                      <Text style={styles.textStyle3}>{strings.BUY_NOW}</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        // navigation.navigate(navigationStrings.SEND_MONEY, {
                        // productDetail: state?.currentChatRoom?.product,
                        // });
                        // setPaymentDone(true);
                      }}
                      style={[
                        styles.buttonStyle,
                        {
                          backgroundColor: offerAccepted
                            ? colors.mainRed
                            : colors.black,
                          marginLeft: scale(15),
                        },
                      ]}>
                      <Text style={styles.textStyle3}>Accepted</Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
              {offerRejected ? (
                <TouchableOpacity
                  onPress={() => {
                    // callHandleOfferReject();
                  }}
                  style={[
                    styles.buttonStyle,
                    {
                      backgroundColor: offerAccepted
                        ? colors.mainRed
                        : colors.black,
                      // marginLeft: scale(15),
                    },
                  ]}>
                  <Text style={styles.textStyle3}>Offer Rejected</Text>
                </TouchableOpacity>
              ) : (
                <>
                  {isLeft && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        if (!state?.userDetails?.accountId) {
                          navigation.navigate(navigationStrings.SET_UP_STRIPE);
                        } else {
                          callHandleOfferAccept(true);
                        }
                      }}
                      style={[
                        styles.buttonStyle,
                        {
                          backgroundColor: offerAccepted
                            ? 'transparent'
                            : colors.mainRed,
                        },
                      ]}>
                      {offerAccepted ? (
                        <Text
                          style={[styles.textStyle3, {color: colors.mainRed}]}>
                          {strings.OFFER_ACCEPTED}
                        </Text>
                      ) : (
                        <Text style={styles.textStyle3}>
                          {strings.ACCEPT_OFFER}
                        </Text>
                      )}
                    </TouchableOpacity>
                  )}
                  {!offerAccepted && (
                    <TouchableOpacity
                      onPress={() => {
                        callHandleOfferReject();
                      }}
                      style={[
                        styles.buttonStyle,
                        {
                          backgroundColor: offerAccepted
                            ? colors.mainRed
                            : colors.black,
                          marginLeft: isLeft ? scale(10) : 0,
                          // width: '100%',
                        },
                      ]}>
                      <Text style={styles.textStyle3}>
                        {strings.CANCEL_OFFER}
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </>
          )}
        </View>
      </View>
    );
  }

  function renderDeliveryAddressCard() {
    return (
      <>
        {openDeliveryAddress
          ? renderOpenDeliveryAddress()
          : renderCloseDeliveryAddress()}
      </>
    );
  }

  function renderItemOnItsWay() {
    return (
      <>
        {state?.currentChatRoom?.product?.userId != state?.userDetails?._id && (
          <>
            {openItemOnItsWay
              ? renderOpenItemOnItsWay()
              : renderCloseItemOnItsWay()}
          </>
        )}
      </>
    );
  }
  function renderRefundCard() {
    return (
      <>{openRefundCard ? renderOpenRefundCard() : renderCloseRefundCard()}</>
    );
  }

  function renderMediaImage() {
    return (
      <>
        <ImageView
          images={[{uri: mediaUrl}]}
          imageIndex={0}
          visible={visible}
          onRequestClose={() => setIsVisible(false)}
        />
        {/* {console.log('mediaUrl', mediaUrl)} */}
        <TouchableOpacity onPress={() => setIsVisible(true)}>
          <Image
            source={{uri: mediaUrl}} // Use the provided mediaUrl as the image source
            style={{
              width: moderateScale(100), // Set the width of the image as needed
              height: moderateScale(100), // Set the height of the image as needed
              resizeMode: 'cover', // Adjust the resizeMode as needed (cover, contain, etc.)
              borderRadius: scale(10), // Apply a border radius for rounded corners
              marginTop: verticalScale(10),
            }}
          />
        </TouchableOpacity>
      </>
    );
  }

  const maybeRenderDeliveryAddressCard = () => {
    if (street && city && zipCode) {
      return renderDeliveryAddressCard();
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {maybeRenderDeliveryAddressCard()}
      {item?.orderSent && renderItemOnItsWay()}

      {showTrackingModal && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={showTrackingModal}
          onRequestClose={() => {
            setShowTrackingModal(!showTrackingModal);
          }}>
          <View style={styles.centeredView2}>
            <View style={styles.modalView2}>
              <TextInput
                style={styles.modalTextInput}
                onChangeText={handleTracking}
                value={tracking}
                placeholder="Enter Tracking Number"
                autoFocus={true}
              />
              <View style={styles.modalButtonGroup}>
                <TouchableOpacity
                  style={[styles.button, styles.buttonClose]}
                  onPress={() => setShowTrackingModal(false)}>
                  <Text style={styles.textStyle4}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonConfirm]}
                  onPress={() => {
                    handleItemSent();
                    setShowTrackingModal(false);
                  }}>
                  <Text style={styles.textStyle4}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      <View
        style={[
          styles.messageContainer,
          {
            paddingHorizontal:
              street &&
              city &&
              province &&
              country &&
              countryCallingCode &&
              phoneNumber &&
              zipCode &&
              mediaUrl
                ? 0
                : scale(10),
            backgroundColor: message
              ? colors.mainRed
              : mediaUrl ||
                price ||
                issue ||
                street ||
                city ||
                province ||
                country ||
                countryCallingCode ||
                phoneNumber ||
                zipCode
              ? 'transparent'
              : colors.lightGrey4,
          },
          isOnLeft('container'),
        ]}>
        <View style={[styles.messageView, {}]}>
          {mediaUrl && renderMediaImage()}
          {message !== '' && (
            <Text style={[styles.message, isOnLeft('message')]}>{message}</Text>
          )}
          {price && renderOfferCard()}
        </View>
      </View>
      <View style={styles.timeView}>
        <Text style={[styles.time, isOnLeft('time')]}>{time}</Text>
      </View>

      {modalVisible && renderDeliveryAddress()}

      {issue && renderRefundCard()}
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView2: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxWidth: '80%',
  },
  modalTextInput: {
    marginBottom: 15,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    width: '100%', // Ensure the TextInput stretches to the modal width
    borderRadius: 5,
    color:'#000'
  },
  modalButtonGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: 100,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginHorizontal: 10, // Add some spacing between buttons
  },
  buttonClose: {
    backgroundColor: colors.greyScale,
    width: '100%',
  },
  buttonConfirm: {
    backgroundColor: colors.mainRed,
    width: '100%',
  },
  textStyle4: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  container: {
    paddingVertical: verticalScale(10),
    marginVertical: verticalScale(5),
    marginHorizontal: scale(24),
  },
  orderReceived: {
    fontSize: scale(12),
    color: colors.white,
    fontWeight: 'bold',
  },
  messageContainer: {
    backgroundColor: colors.mainRed,
    maxWidth: '80%',
    alignSelf: 'flex-end',
    flexDirection: 'row',
    borderRadius: scale(10),
    marginHorizontal: scale(10),
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(10),
  },
  issueTextStyle: {
    fontSize: scale(12),
    textAlign: 'center',
    color: colors.black,
    paddingTop: verticalScale(25),
  },
  messageView: {
    backgroundColor: 'transparent',
  },
  timeView: {
    backgroundColor: 'transparent',
    paddingLeft: scale(10),
    justifyContent: 'flex-end',
  },
  message: {
    color: colors.white,
    alignSelf: 'flex-start',
    fontSize: scale(14),
  },
  time: {
    color: colors.white,
    alignSelf: 'flex-end',
    fontSize: scale(10),
    paddingRight: scale(10),
    paddingTop: verticalScale(5),
  },
  textStyle: {
    color: colors.black,
    fontSize: scale(15),
    fontWeight: '700',
  },
  textStyle2: {
    color: colors.black,
    fontSize: scale(13),
    fontWeight: '600',
    paddingTop: verticalScale(10),
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: verticalScale(10),
  },
  buttonStyle: {
    width: moderateScale(120),
    height: moderateScale(35),
    borderRadius: moderateScale(19),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mainRed,
  },
  buttonStyleOrderReceived: {
    alignSelf: 'center',
    width: moderateScale(247),
    height: moderateScale(38),
    borderRadius: moderateScale(23),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mainRed,
    marginTop: verticalScale(15),
  },
  textStyle3: {
    color: colors.white,
    fontSize: scale(12),
    fontWeight: '600',
  },
  deliveryContainer: {
    width: moderateScale(167),
    height: moderateScale(35),
    borderRadius: moderateScale(19),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mainRed,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(22),
  },
  modalView: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: moderateScale(20),
    marginHorizontal: scale(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  imageTruck: {
    height: moderateScale(24),
    width: moderateScale(24),
  },
  forwardCap: {
    height: moderateScale(10),
    width: moderateScale(10),
  },
  headerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: scale(16),
    marginVertical: verticalScale(15),
  },
  deliveryText: {
    fontSize: scale(14),
    fontWeight: '600',
    color: colors.black,
    paddingLeft: scale(12),
    paddingVertical: 5,
  },
  textInput: {
    width: moderateScale(293),
    height: moderateScale(45),
    alignSelf: 'center',
    borderRadius: scale(4),
    // backgroundColor: colors.textInputColor,
    marginTop: verticalScale(9),
    paddingHorizontal: scale(17),
    fontSize: textScale(14),
    color:'#000'
  },
  sendButton: {
    width: moderateScale(293),
    height: moderateScale(45),
    alignSelf: 'center',
    borRadius: scale(4),
    backgroundColor: colors.mainRed,
    marginTop: verticalScale(9),
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendStyle: {
    fontSize: textScale(14),
    color: colors.white,
    fontWeight: '600',
  },
  addressSentContainer: {
    flexDirection: 'row',
    height: moderateScale(58),
    width: moderateScale(325),
    borderRadius: moderateScale(13),
    alignSelf: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.white,
    paddingHorizontal: scale(16),
  },
  addressSentContainerWhenOpen: {
    width: moderateScale(325),
    padding: scale(10),
    borderRadius: moderateScale(13),
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.white,
    paddingHorizontal: scale(16),
  },

  itemOnItsWayWhenOpen: {
    padding: scale(10),
    borderRadius: moderateScale(13),
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.white,
    paddingHorizontal: scale(16),
    marginTop: verticalScale(10),
  },

  itemOnItsWayWhenClose: {
    flexDirection: 'row',
    height: moderateScale(58),
    width: moderateScale(325),
    borderRadius: moderateScale(13),
    alignSelf: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: colors.white,
    paddingHorizontal: scale(16),
    marginTop: verticalScale(10),
  },
  boldStyle: {
    fontSize: textScale(14),
    fontWeight: '600',
    color: colors.black,
    paddingTop: verticalScale(5),
  },
  lightStyle: {
    color: colors.textColor,
  },
  dummyText: {
    fontSize: textScale(14),
    fontWeight: '600',
    color: colors.black,
  },
});

export default MessageList;
