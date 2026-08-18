import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  Keyboard,
} from 'react-native';

import React, {FC, useEffect, useRef, useState} from 'react';
import styles from './styles';
import {imagePath, strings} from '../../../constants';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {MessageList, ProductCard} from '../../../Components';
import MakeOfferModal from '../Home/MakeOfferModal';
import {useDispatch, useSelector} from 'react-redux';

import {
  fetchMessages,
  openChatApiCall,
  sendMessageAction,
  sendOfferAction,
  updateMessageAction,
  updateOfferAction,
} from '../../../redux/actions/MessageActions';

import {socket} from '../../../services/store/SocketIO';
import moment from 'moment';
import {placeholderProduct, profilePic} from '../../../constants/constants';
import uploadImageOnS3 from '../../../utils/useS3Bucket';
import ImageCropPicker from 'react-native-image-crop-picker';
import {heightToDp} from '../../../utils/responsive';
import navigationStrings from '../../../constants/navigationStrings';
import RenderGuidelines from './RenderGuidelines';
import ReactNativeModal from 'react-native-modal';

interface MessagePlaygroundProps {
  navigation: any;
  route: any;
}

const MessagePlayground: FC<MessagePlaygroundProps> = ({route, navigation}) => {
  const dispatch: any = useDispatch();

  const state = useSelector((state: any) => state?.auth);

  const {item, offerSend, issue, key} = route.params;
  // console.log('item  ==> ', item);
  // console.log('asduas ', state?.currentChatRoom?.product);

  const [message, setMessage] = useState('');
  const [price, setPrice] = useState('');
  const [showMakeOfferModal, setShowMakeOfferModal] = useState(false);
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [province, setProvince] = useState('');
  const [tracking, setTracking] = useState('');
  const [countryCallingCode, setCountryCallingCode] = useState('');
  const [messagesArray, setMessagesArray] = useState<any[]>([]);
  const [paymentDone, setPaymentDone] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [camModalVisible, setCamModalVisible] = useState(false);
  const [addressSent, setAddressSent] = useState(false);
  const [isImagesUploaded, setIsImagesUploaded] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [offers, setOffers] = useState([]);
  const user = useRef(0);
  const ScrollViewRef: any = useRef(null);

  const chatUsersId =
    useSelector((state: any) => state?.auth?.chatUsersId) || [];
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // console.log('current chat room', state.currentChatRoom);

  const [headerHeight, setHeaderHeight] = useState(0);
  const [chatHeight, setChatHeight] = useState(0);

  const onHeaderLayout = (event: any) => {
    const {height} = event.nativeEvent.layout;
    setHeaderHeight(height);
  };

  const onChatLayout = (event: any) => {
    const {height} = event.nativeEvent.layout;
    setChatHeight(height);
  };

  const callFetchMessages = async () => {
    dispatch(
      fetchMessages({
        chatId: state?.currentChatRoom?._id,
        setFinalData: (e: any) => {
          setMessagesArray(e);
          console.log('message  array ', e);

          if (e?.length == 0) {
            setShowPopup(true);
          }
        },
        setLoading: (e: any) => {
          setLoading(e);
        },
      }),
    );
  };

  const openChat = async () => {
    dispatch(
      openChatApiCall({
        chatId: state?.currentChatRoom?._id,
      }),
    );
  };

  useEffect(() => {
    if (!chatUsersId.includes(state?.currentChatRoom?._id)) {
      setShowPopup(true);
      dispatch({
        type: 'set',
        chatUsersId: [...chatUsersId, state?.currentChatRoom?._id],
      });
    }

    callFetchMessages();
    openChat();
  }, []);

  const takePhotoFromCamera = async () => {
    setIsImagesUploaded(true);

    try {
      const image = await ImageCropPicker.openCamera({
        width: 1024,
        height: 1024,
        cropping: true,
      });

      console.log('Image', image);

      if (image) {
        // setModalForSelectingPictureMode(false);
        const filename = image.path.split('/').pop(); // Extract filename from path
        const imageUrl = await uploadImageOnS3({...image, filename}); // Pass filename as a separate property
        // setSelectedPhotos((prevPhotos: any) => [
        //   ...prevPhotos,
        //   {...image, s3Url: imageUrl},
        // ]);

        const newMessage = {
          time: new Date().toLocaleTimeString(),
          user: {_id: state?.userDetails?._id},
          sender_id: state?.userDetails?._id,
          text: message.trim(),
          mediaUrl: imageUrl,
          room: state?.currentChatRoom?._id,
        };
        console.log('msg send', newMessage);
        socket.emit('msg send', newMessage);
        setCamModalVisible(false);
        setMessagesArray(prevMessages => [...prevMessages, newMessage]);

        await dispatch(
          sendMessageAction({
            chatId: state?.currentChatRoom?._id,
            content: message.trim(),
            mediaUrl: imageUrl,
          }),
        );
      }

      setIsImagesUploaded(false);
    } catch (error: any) {
      if (error.code === 'E_PERMISSION_MISSING') {
        Alert.alert('Oops...', 'Please enable Camera permissions', [
          {text: 'OK'},
        ]);
        setIsImagesUploaded(false);
      } else if (error.message !== 'User cancelled image selection') {
        console.log('Error Log...', error);
        setIsImagesUploaded(false);
      }
    }
  };

  const choosePhotoFromLibrary = async () => {
    setIsImagesUploaded(true);

    try {
      const images = await ImageCropPicker.openPicker({
        width: 1024,
        height: 1024,
        cropping: true,
        multiple: false,
        // maxFiles: MAX_PHOTOS - selectedPhotos.length,
        smartAlbums: ['Favorites', 'RecentlyAdded', 'UserLibrary'],
      });
      console.log('images', images);
      if (images) {
        var imageUrl: any = '';
        try {
          // setModalForSelectingPictureMode(false);
          imageUrl = await uploadImageOnS3(images);
          const newMessage = {
            time: new Date().toLocaleTimeString(),
            user: {_id: state?.userDetails?._id},
            sender_id: state?.userDetails?._id,
            text: message.trim(),
            mediaUrl: imageUrl,
            room: state?.currentChatRoom?._id,
          };
          console.log('msg send', newMessage);
          socket.emit('msg send', newMessage);
          setCamModalVisible(false);
          setMessagesArray(prevMessages => [...prevMessages, newMessage]);

          await dispatch(
            sendMessageAction({
              chatId: state?.currentChatRoom?._id,
              content: message.trim(),
              mediaUrl: imageUrl,
            }),
          );
          setIsImagesUploaded(false);
        } catch (err) {
          console.log(err);
          return null;
        }

        setIsImagesUploaded(false);
        // setSelectedPhotos((prevPhotos: any) => [
        //   ...prevPhotos,
        //   ...updatedPhotos.filter(photo => photo !== null),
        // ]);
      } else {
        setIsImagesUploaded(false);

        console.log('else');
      }
    } catch (error: any) {
      setIsImagesUploaded(false);

      if (error.code === 'E_PERMISSION_MISSING') {
        Alert.alert('Oops...', 'Please enable Photo Library permissions', [
          {text: 'OK'},
        ]);
      } else if (error.message !== 'User cancelled image selection') {
        console.log('Error Log...', error);
      }
    }
  };

  // Handlers

  const handleStreet = (text: string) => {
    setStreet(text);
  };

  const handleCity = (text: string) => {
    setCity(text);
  };
  const handleZipCode = (text: string) => {
    setZipCode(text);
  };
  const handlePhoneNumber = (text: string) => {
    setPhoneNumber(text);
  };
  const handleProvince = (text: string) => {
    setProvince(text);
  };
  const handleTracking = (text: string) => {
    setTrackingNumber(text);
  };
  const handleCountry = (text: string) => {
    setCountry(text);
  };
  const handleCountryCallingCode = (text: string) => {
    setCountryCallingCode(text);
  };

  socket.off('msg recieve').on('msg recieve', arg => {
    console.log(
      'argument msg recieved',
      arg,
      arg?.sender_id != state?.userDetails?._id,
    );
    if (arg?.sender_id != state?.userDetails?._id) {
      console.log('is inside');
      var arr = [...messagesArray, arg];
      console.log('arr ==', arg);
      setMessagesArray(arr);
      if (arg?.price) {
        dispatch(
          updateOfferAction({
            offer: arg?.price,
            offerAccepted: arg?.offerAccepted,
            offerRejected: arg?.offerRejected,
          }),
        );
      }
    } else {
      if (arg?.price) {
        dispatch(
          updateOfferAction({
            offer: arg?.price,
            offerAccepted: arg?.offerAccepted,
            offerRejected: arg?.offerRejected,
          }),
        );
      }
    }
  });

  const handleSend = async () => {

    if (message.trim() !== '') {
      const newMessage = {
        time: new Date().toLocaleTimeString(),
        user: {_id: state?.userDetails?._id},
        sender_id: state?.userDetails?._id,
        text: message.trim(),
        room: state?.currentChatRoom?._id,
      };
      console.log('msg send', newMessage);


      socket.emit('msg send', newMessage);

      setMessagesArray(prevMessages => [...prevMessages, newMessage]);
      setMessage('');
      setPrice('');
      
      ScrollViewRef.current.scrollToEnd({animated: true});

      await dispatch(
        sendMessageAction({
          chatId: state?.currentChatRoom?._id,
          content: message.trim(),
          mediaUrl: '',
          orderSent: state?.currentChatRoom?.latestMessage?.orderSent,
          orderReceived: state?.currentChatRoom?.latestMessage?.orderReceived,
          deliveryDetails:
            state?.currentChatRoom?.latestMessage?.deliveryDetails,
        }),
      );
    }
  };

  const handleSendOffer = async () => {
    if (price.trim() !== '') {
      const newMessage = {
        time: new Date().toLocaleTimeString(),
        user: {_id: state?.userDetails?._id},
        sender_id: state?.userDetails?._id,
        text: '',
        price: price,
        room: state?.currentChatRoom?._id,
      };
      socket.emit('msg send', newMessage);

      setMessagesArray(prevMessages => [...prevMessages, newMessage]);
      setPrice('');
      setShowMakeOfferModal(false);

      ScrollViewRef.current.scrollToEnd({animated: true});

      await dispatch(
        sendMessageAction({
          chatId: state?.currentChatRoom?._id,
          content: message.trim(),
          price: price,
          mediaUrl: '',
        }),
      );

      const updatedOffers = offers.map((offer: any) => ({
        ...offer,
        status: offer.id === newMessage.id ? 'Active' : 'Offer cancelled',
      }));

      setOffers(updatedOffers);
    }
  };

  const handleOfferAccept = async (price: any, _id: any) => {
    console.log('handleOfferAccept', price);

    if (price.trim() !== '') {
      const newMessage = {
        time: new Date().toLocaleTimeString(),
        user: {_id: state?.userDetails?._id},
        sender_id: state?.userDetails?._id,
        text: '',
        price: price,
        offerAccepted: true,
        room: state?.currentChatRoom?._id,
      };
      socket.emit('msg send', newMessage);

      // setMessagesArray(prevMessages => [...prevMessages, newMessage]);
      // setPrice('');
      // setShowMakeOfferModal(false);

      ScrollViewRef.current.scrollToEnd({animated: true});
      if (_id) {
        await dispatch(
          updateMessageAction({
            _id: _id,
            chatId: state?.currentChatRoom?._id,
            content: message.trim(),
            price: price,
            offerAccepted: true,
            mediaUrl: '',
          }),
        );
      } else {
        await dispatch(
          sendMessageAction({
            chatId: state?.currentChatRoom?._id,
            price: price,
            offerAccepted: true,
            mediaUrl: '',
          }),
        );
      }
    }
  };

  const handleOfferReject = async (price: any, _id: any) => {
    console.log('handleOfferReject', price);

    if (price.trim() !== '') {
      const newMessage = {
        time: new Date().toLocaleTimeString(),
        user: {_id: state?.userDetails?._id},
        sender_id: state?.userDetails?._id,
        text: '',
        price: price,
        offerRejected: true,
        room: state?.currentChatRoom?._id,
      };
      socket.emit('msg send', newMessage);

      // setMessagesArray(prevMessages => [...prevMessages, newMessage]);
      // setPrice('');
      // setShowMakeOfferModal(false);

      ScrollViewRef.current.scrollToEnd({animated: true});
      if (_id) {
        await dispatch(
          updateMessageAction({
            _id: _id,
            chatId: state?.currentChatRoom?._id,
            content: message.trim(),
            price: price,
            offerRejected: true,
            mediaUrl: '',
          }),
        );
      } else {
        await dispatch(
          sendMessageAction({
            chatId: state?.currentChatRoom?._id,
            price: price,
            offerRejected: false,
            mediaUrl: '',
          }),
        );
      }
    }
  };

  const handleSendDeliveryAddress = async () => {
    console.log('DATA ===> ', street, city, zipCode);
    if (street !== '' && city !== '' && zipCode !== '') {
      const newMessage = {
        time: new Date().toLocaleTimeString(),
        user: {_id: state?.userDetails?._id},
        sender_id: state?.userDetails?._id,
        text: '',
        price: '',
        offerAccepted: false,
        room: state?.currentChatRoom?._id,
        deliveryDetails: {
          street: street,
          city: city,
          zipCode: zipCode,
          phoneNumber: phoneNumber,
          province: province,
          country: 'UK',
          countryCallingCode: '+44',
        },
      };
      socket.emit('msg send', newMessage);

      // setMessagesArray(prevMessages => [...prevMessages, newMessage]);

      await dispatch(
        sendMessageAction({
          chatId: state?.currentChatRoom?._id,
          content: '',
          price: price,
          mediaUrl: '',
          deliveryDetails: {
            street: street,
            city: city,
            zipCode: zipCode,
            phoneNumber: phoneNumber,
            province: province,
            country: 'UK',
            countryCallingCode: '+44',
          },
        }),
      );

      setStreet('');
      setCity('');
      setZipCode('');
      setCountry('');
      setPhoneNumber('');
      setProvince('');
      setCountryCallingCode('');
      setModalVisible(false);
      setAddressSent(true);

      ScrollViewRef.current.scrollToEnd({animated: true});
    } else {
      Alert.alert('Please fill all the fields');
    }
  };

  // Render
  function renderHeader() {
    return (
      <View
        onLayout={onHeaderLayout}
        style={[
          styles.headerContainer,
          {
            marginBottom: verticalScale(10),
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1,
          },
        ]}>
        {/* Back arrow  */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.arrowWrapper}>
          <Image source={imagePath.icArrowLeft} style={styles.backArrow} />
        </TouchableOpacity>
        {/* Profile Image */}
        <TouchableOpacity
          style={styles.profileImageContainer}
          onPress={() => {
            navigation.navigate(navigationStrings.SELLER_PROFILE, {
              user:
                state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
                  ? state?.currentChatRoom?.users[1]
                  : state?.currentChatRoom?.users[0],
            });
          }}>
          <Image
            source={{
              uri:
                state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
                  ? state?.currentChatRoom?.users[1]?.profileImageUrl
                    ? state?.currentChatRoom?.users[1]?.profileImageUrl
                    : profilePic
                  : state?.currentChatRoom?.users[0]?.profileImageUrl
                  ? state?.currentChatRoom?.users[0]?.profileImageUrl
                  : profilePic,
            }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
        {/* Name and online status */}
        <View style={styles.nameOnline}>
          <Text
            style={[
              styles.nameStyles,
              {
                fontSize: 14,
              },
            ]}>
            {console.log(
              'state?.currentChatRoom?.users[1]?.firstName',
              state?.currentChatRoom?.users.length,
            )}
            {state?.currentChatRoom?.users[0]?._id == state?.userDetails?._id
              ? state?.currentChatRoom?.users[1]?.firstName
              : state?.currentChatRoom?.users[0]?.firstName}
          </Text>
          {/* <Text
            style={[
              styles.onlineStatus,
              {
                fontSize: 10,
              },
            ]}>
            Online
          </Text> */}
        </View>
      </View>
    );
  }

  // const textInputRef = useRef<TextInput>(null);
  // const [showKeyboard, setShowKeyboard] = useState(false); // State to trigger re-render

  // const handleFocusTextInput = () => {
  //   // Set showKeyboard to true to trigger re-render
  //   setShowKeyboard(true);
  // };

  // // After re-render, focus the TextInput when showKeyboard becomes true
  // useEffect(() => {
  //   if (showKeyboard && textInputRef.current) {
  //     textInputRef.current.focus();
  //     setShowKeyboard(false); // Reset showKeyboard to false after focusing
  //   }
  // }, [showKeyboard]);

  const [keyboardOpen, setKeyboardOpen] = useState(false); // State to track keyboard visibility

  // Function to update keyboardOpen state based on keyboard visibility
  const handleKeyboardDidShow = () => {
    setKeyboardOpen(true);
  };

  const handleKeyboardDidHide = () => {
    setKeyboardOpen(false);
  };

  // Add event listeners when component mounts
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      handleKeyboardDidShow,
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      handleKeyboardDidHide,
    );

    // Clean up event listeners when component unmounts
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  function renderChatsTextInput() {
    return (
      <View style={styles.chatsInputContainerWithSend}>
        {/* TextInput with icons */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View
            style={[
              styles.textInputContainer,
              keyboardOpen
                ? {marginBottom: verticalScale(60)}
                : {marginBottom: verticalScale(20)},
            ]}>
            {/* dollar Sign */}
            {/* <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowMakeOfferModal(true)}>
              <Image
                resizeMode="contain"
                source={imagePath.icDollar}
                style={styles.commonStyle}
              />
            </TouchableOpacity> */}

            {/* Small Vertical Line */}
            {/* <View style={styles.smallVerticalLine} /> */}
            {/* Text Input */}

            <TextInput
              multiline
              value={message}
              onChangeText={text => setMessage(text)}
              style={[styles.textWriting]}
              placeholder={strings.TYPE_MESSAGE}
              placeholderTextColor={colors.placeHolderTextColor}
            />
            {/* microphone */}
            {/* <Image
              resizeMode="contain"
              source={imagePath.icMicrophone}
              style={styles.imageIconStyle}
            /> */}
            {/* Link */}
            <TouchableOpacity
              onPress={() => {
                setCamModalVisible(true);
              }}>
              <Image
                resizeMode="contain"
                source={imagePath.icLink}
                style={[styles.imageIconStyle, {marginLeft: scale(10)}]}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>


        {/* Send Button */}
        <TouchableOpacity
          onPress={handleSend}
          style={[styles.sendContainer, {}]}>
          <Image
            resizeMode="contain"
            source={imagePath.icChatSent}
            style={styles.sendImage}
          />
        </TouchableOpacity>
      </View>
    );
  }

  const handleItemSent = async () => {
    const newMessage = {
      time: new Date().toLocaleTimeString(),
      user: {_id: state?.userDetails?._id},
      sender_id: state?.userDetails?._id,
      text: '',

      room: state?.currentChatRoom?._id,

      deliveryDetails: state?.currentChatRoom?.latestMessage?.deliveryDetails,
      orderSent: true,
    };
    socket.emit('msg send', newMessage);

    // setMessagesArray(prevMessages => [...prevMessages, newMessage]);
    setPrice('');
    setShowMakeOfferModal(false);

    ScrollViewRef.current.scrollToEnd({animated: true});

    await dispatch(
      sendMessageAction({
        chatId: state?.currentChatRoom?._id,
        content: message.trim(),
        price: price,
        mediaUrl: '',
        orderSent: true,
        deliveryDetails: state?.currentChatRoom?.latestMessage?.deliveryDetails,
      }),
    );
  };

  function renderMessageList() {
    let updatedMessages = [...messagesArray];

    // Assuming each message with a price is an offer
    let offers = updatedMessages.filter(message => message.price);

    // Sort offers by createdAt date (newest first)
    offers.sort(
      (a: number, b: number) => new Date(b.createdAt) - new Date(a.createdAt),
    );

    // Mark all offers as cancelled except the newest one
    offers.forEach((offer, index) => {
      offer.offerStatus = index === 0 ? 'active' : 'cancelled';
    });

    const prod =
      item.images !== undefined ? item : state?.currentChatRoom?.product;

    const firstDeliveryDetailsIndex = updatedMessages.findIndex(
      message =>
        message?.deliveryDetails?.street &&
        message?.deliveryDetails?.city &&
        message?.deliveryDetails?.zipCode,
    );

    const lastMessage = updatedMessages.slice(-1)[0];

    return (
      <View
        style={{
          flex: 1,
          marginTop: headerHeight,
          marginBottom: chatHeight * 1.2,
        }}>
        <TouchableOpacity
          style={{
            marginBottom: 5,
          }}
          onPress={() => {
            navigation.navigate('ProductDetail', {
              productDetail: prod,
            });

            // navigation.navigate(navigationStrings.SET_UP_STRIPE);

            // navigation.navigate(navigationStrings.HAVE_AN_ISSUE, {
            //   item: state?.currentChatRoom,
            //   key: 'productDetail',
            // });

            // navigation.navigate(navigationStrings.SEND_MONEY, {
            //   productDetail: state?.currentChatRoom?.product,
            // });
          }}>
          <ProductCard
            setShowMakeOfferModal={() => {
              setShowMakeOfferModal(true);
            }}
            hideDesc={true}
            fromChat={true}
            productImage={{
              uri:
                prod?.images?.length > 0 ? prod?.images[0] : placeholderProduct,
            }}
            handleOfferAccept={(price: any) => {
              handleOfferAccept(price);
            }}
            handleOfferReject={(price: any) => {
              handleOfferReject(price);
            }}
            name={prod?.title}
            description={prod?.description}
            price={`${
              state?.currentChatRoom?.offer
                ? state?.currentChatRoom?.offer
                : state?.currentChatRoom?.product?.price
            }`}
          />
        </TouchableOpacity>

        <ScrollView
          onContentSizeChange={() => {
            ScrollViewRef.current.scrollToEnd({animated: true});
          }}
          ref={ref => (ScrollViewRef.current = ref)}
          style={{backgroundColor: colors.white}}>
          {/* {key === 'productDetail' && ( */}
          {/* )} */}

          {updatedMessages.map((message, index) => (
            <>
              <MessageList
                key={index}
                handleOfferAccept={(price: any) => {
                  handleOfferAccept(price, message?._id);
                }}
                handleOfferReject={(price: any) => {
                  handleOfferReject(price, message?._id);
                }}
                offerRejectedProp={message?.offerRejected}
                item={message}
                handleItemSent={() => {
                  handleItemSent();
                }}
                time={moment(message.createdAt).format('DD/MM/YYYY hh:mm A')}
                isLeft={message.user?._id !== state?.userDetails?._id}
                message={message.text}
                mediaUrl={message?.mediaUrl}
                keyOfCard={key}
                price={message.price}
                offerAcceptedProp={message?.offerAccepted}
                modalLoading={() => setModalVisible(true)}
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                addressSent={addressSent}
                street={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.street
                    : undefined
                }
                city={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.city
                    : undefined
                }
                zipCode={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.zipCode
                    : undefined
                }
                phoneNumber={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.phoneNumber
                    : undefined
                }
                province={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.province
                    : undefined
                }
                country={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.country
                    : undefined
                }
                countryCallingCode={
                  index === firstDeliveryDetailsIndex
                    ? message?.deliveryDetails?.countryCallingCode
                    : undefined
                }
                handleStreet={handleStreet}
                setStreet={setStreet}
                handleCity={handleCity}
                handleZipCode={handleZipCode}
                handlePhoneNumber={handlePhoneNumber}
                handleProvince={handleProvince}
                tracking={trackingNumber}
                handleTracking={handleTracking}
                handleCountry={handleCountry}
                handleCountryCallingCode={handleCountryCallingCode}
                handleSendDeliveryAddress={handleSendDeliveryAddress}
                issue={issue}
                offerStatus={message.offerStatus}
              />
            </>
          ))}
        </ScrollView>
      </View>
    );
  }

  // console.log('id ' ,state?.currentChatRoom?._id )
  // console.log('users ' ,chatUsersId )

  return (
    // <KeyboardAvoidingView
    //   behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    //   style={{flex: 1}}>
    <SafeAreaView style={[styles.container, {}]}>
      <ReactNativeModal
        onBackdropPress={() => setCamModalVisible(false)}
        isVisible={camModalVisible}>
        <View
          style={{
            padding: moderateScale(10),
            backgroundColor: colors.white,
            borderRadius: moderateScale(12),
            marginHorizontal: scale(16),
          }}>
          {!isImagesUploaded ? (
            <>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => choosePhotoFromLibrary()}
                // key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                {/* Title */}
                <Text style={styles.labelStyle}>Choose from gallery</Text>

                {/* Arrow Icon */}
                <View style={styles.arrowCont}>
                  <Image
                    resizeMode="contain"
                    source={imagePath.icRightArrow}
                    style={styles.arrowLeft}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => takePhotoFromCamera()}
                // key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                {/* Title */}
                <Text style={styles.labelStyle}>Open Camera</Text>

                {/* Arrow Icon */}
                <View style={styles.arrowCont}>
                  <Image
                    resizeMode="contain"
                    source={imagePath.icRightArrow}
                    style={styles.arrowLeft}
                  />
                </View>
              </TouchableOpacity>
            </>
          ) : (
            <ActivityIndicator />
          )}
        </View>
      </ReactNativeModal>

      {showMakeOfferModal && (
        <MakeOfferModal
          isVisible={showMakeOfferModal}
          onClose={() => setShowMakeOfferModal(false)}
          price={price}
          productDetail={state?.currentChatRoom?.product}
          onChangePrice={(text: string) => setPrice(text)}
          onSendOffer={handleSendOffer}
        />
      )}
      {renderHeader()}
      {loading ? (
        <View style={{flex: 1}}>
          <ActivityIndicator />
        </View>
      ) : showPopup ? (
        <RenderGuidelines showPopup={showPopup} setShowPopup={setShowPopup} />
      ) : (
        renderMessageList()
      )}

      {renderChatsTextInput()}
    </SafeAreaView>
    // </KeyboardAvoidingView>
  );
};

export default MessagePlayground;
