import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Share,
  Modal,
  Platform,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {SliderBox} from 'react-native-image-slider-box';
import navigationStrings from '../../../constants/navigationStrings';
import styles from './styles';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {
  ButtonWithIcon,
  LineDivider,
  TextButton,
  TextIcon,
  UserCard,
} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import MakeOfferModal from './MakeOfferModal';
import {accessChat} from '../../../redux/actions/chatActions';
import {useDispatch, useSelector} from 'react-redux';
import {socket} from '../../../services/store/SocketIO';
import {
  getMyFavs,
  getMyRecents,
  getUserProducts,
  toggleFavourite,
  toggleRecentView,
} from '../../../redux/actions/productAction';
import {heightToDp, widthToDp} from '../../../utils/responsive';
import {profilePic} from '../../../constants/constants';
import {
  getMyReviews,
  getReviewsOfSeller,
} from '../../../redux/actions/ReviewActions';
import ProductReviewCard from '../../../Components/ProductReviewCard';
import moment from 'moment';
import {addPoundSymbol, getRelativeTime} from '../../../utils/functions';
import {sendMessageAction} from '../../../redux/actions/MessageActions';
import {
  GestureHandlerRootView,
  PinchGestureHandler,
  PinchGestureHandlerGestureEvent,
  State,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import ImageViewer from 'react-native-image-zoom-viewer';
import {Rating} from 'react-native-ratings';
import MyProductCard from '../../../Components/MyProductCard';

interface ProductDetailProps {
  navigation: any;
  route: any;
}
const ReviewItem = ({review}) => {
  return (
    <View style={styles.reviewItemContainer}>
      {/* Display the review content */}
      <Text style={styles.reviewText2}>{review.review}</Text>

      {/* Display the rating as stars */}
      <Rating
        type="star"
        readonly
        startingValue={parseInt(review.stars)}
        imageSize={20}
        style={styles.rating}
      />
    </View>
  );
};

const ProductDetail: FC<ProductDetailProps> = ({navigation, route}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);

  const [ratings, setRatings] = useState();

  const [showMakeOfferModal, setShowMakeOfferModal] = useState(false);
  const [price, setPrice] = useState('');
  const {productDetail} = route.params;

  const sellerId = productDetail.userId;

  const sellerProducts = state?.products?.filter(
    (product: any) => product.userId === sellerId,
  );

  const callToggleRecent = async () => {
    dispatch(
      toggleRecentView({
        productId: productDetail?._id,
        getMyRecents: () => dispatch(getMyRecents()),
      }),
    );
  };

  const callToggleFavourite = async () => {
    dispatch(
      toggleFavourite({
        productId: productDetail?._id,
        getMyFavs: () => {
          dispatch(getMyFavs());
        },
      }),
    );
  };

  const callGetMyReviews = async () => {
    await dispatch(getMyReviews());
  };

  useEffect(() => {
    callToggleRecent();
    // callGetMyReviews();
  }, []);

  const getReviews = async () => {
    dispatch(getReviewsOfSeller(sellerId, setRatings));
  };

  const getSellerProducts = async () => {
    dispatch(getUserProducts({sellerId}));
  };

  useEffect(() => {
    getReviews();
    getSellerProducts();
  }, []);

  //helper

  function renderSimilarListingsDetails(item: any, index: number) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate(navigationStrings.PRODUCT_DETAIL, {
            productDetail: item,
          })
        }
        style={styles.productCard}>
        {/* Product Image  */}
        <View>
          <Image
            resizeMode="contain"
            source={item.icon}
            style={styles.productImage}
          />
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.heartIconContainer}>
            <Image
              resizeMode="contain"
              // source={imagePath.icLove}
              source={
                state?.userDetails?.favourites?.includes(item?._id)
                  ? imagePath.icFilledHeart
                  : imagePath.icUnfilledHeart
              }
              style={styles.imgLoveStyle}
            />
          </TouchableOpacity>
        </View>

        {/* Name */}

        <Text style={styles.nameAndPrice}>{item.name}</Text>

        {/* Details */}

        <Text style={styles.detailsStyle}>{item.details}</Text>

        {/* Price */}

        <Text style={styles.nameAndPrice}>{item.price}</Text>
      </TouchableOpacity>
    );
  }

  // Render

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const openImage = (image: any) => {
    if (image && image !== null) {
      setSelectedImage(image);
      setModalVisible(true);
    }
  };

  const renderFullScreenImage = () => (
    <Modal
      visible={modalVisible}
      transparent={true}
      onRequestClose={() => setModalVisible(false)}>
      <ImageViewer
        imageUrls={[{url: selectedImage}]} // Convert the selected image into the format expected by ImageViewer
        onSwipeDown={() => setModalVisible(false)}
        enableSwipeDown={true}
      />
    </Modal>
  );

  function renderProductImageCarousel() {
    return (
      <GestureHandlerRootView style={{flex: 1}}>
        <View>
          <SliderBox
            images={productDetail?.images}
            dotColor={colors.lightGrey4}
            sliderBoxHeight={430}
            activeOpacity={1}
            onCurrentImagePressed={(index: any) =>
              openImage(productDetail?.images[index])
            }
            dotStyle={styles.dotStyles}
          />

          {renderFullScreenImage()}
          <View style={styles.header}>
            <ButtonWithIcon
              icon={imagePath.icArrowLeft}
              onPress={() => navigation.goBack()}
              buttonContainerStyle={styles.backArrow}
              label=""
            />

            {productDetail.userId !== state.userDetails._id ? (
              <>
                {/* Love */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.heartandShareContainer}
                  onPress={() => {
                    callToggleFavourite();
                  }}>
                  <Image
                    resizeMode="contain"
                    source={imagePath.icHeart}
                    style={[
                      styles.heartStyle,
                      {
                        tintColor: state?.userDetails?.favourites?.includes(
                          productDetail?._id,
                        )
                          ? 'red'
                          : 'black',
                      },
                    ]}
                  />
                </TouchableOpacity>
              </>
            ) : (
              <>
                {/* Edit */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.heartandShareContainer}
                  onPress={() =>
                    navigation.navigate(navigationStrings.EDIT_ITEM, {
                      productDetail: productDetail,
                      key: 'myListings',
                    })
                  }>
                  <Image
                    resizeMode="contain"
                    source={imagePath.icEdit}
                    style={styles.imgLoveStyle}
                    tintColor={colors.black}
                  />
                </TouchableOpacity>
              </>
            )}

            {/* Share */}
            <TouchableOpacity
              onPress={async () => {
                // share
                await Share.share({
                  title: 'App link',
                  message: 'Message + link: techout.com',
                  url: 'https://techout.com',
                });
              }}
              activeOpacity={0.8}
              style={[styles.heartandShareContainer, {right: scale(24)}]}>
              <Image
                resizeMode="contain"
                source={imagePath.icSend}
                style={styles.heartStyle}
              />
            </TouchableOpacity>
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  function renderProductDetails() {
    return (
      <View style={styles.detailContainer}>
        <Text style={styles.nameOfProduct}>{productDetail?.title}</Text>
        {/* <Text style={styles.nameOfProduct}>{productDetail?.description}</Text> */}
      </View>
    );
  }

  function renderButtons() {
    return (
      <View style={styles.buttonsContainer}>
        <>
          <TextButton
            label={strings.MAKE_OFFER}
            buttonContainerStyle={styles.buttonContainerStyles}
            labelStyle={styles.labelStyle}
            onPress={() => setShowMakeOfferModal(true)}
          />

          <TextButton
            label={strings.CHAT_NOW}
            buttonContainerStyle={styles.buttonContainerStyles2}
            labelStyle={styles.labelStyle}
            onPress={async () => {
              console.log('item?._id', productDetail?.userId);
              await dispatch(
                accessChat({
                  productId: productDetail?._id,
                  userId: productDetail?.userId,
                  callSocket: async (id: any) => {
                    console.log('connect user');
                    await socket.emit('join chat', id);

                    navigation.navigate(navigationStrings.MESSAGE_PLAYGROUND, {
                      item: productDetail,
                      key: 'productDetail',
                    });
                  },
                }),
              );
            }}
          />
        </>
      </View>
    );
  }

  function renderStars() {
    const stars = [];

    for (let i = 0; i < 5; i++) {
      stars.push(
        <Image
          resizeMode="contain"
          key={i}
          source={imagePath.icStar}
          style={[
            styles.starsStyle,
            {marginLeft: i === 0 ? scale(17) : scale(5)},
          ]}
        />,
      );
    }

    return stars;
  }

  function renderUserCard(item: any, index: any) {
    return (
      <ProductReviewCard item={item} starCount={item?.rating} index={index} />
    );
  }

  function renderBigBox() {
    return (
      <View style={styles.bigBoxContainer}>
        <TextIcon icon={imagePath.icShield} title={strings.VERIFIED_SELLER} />
        <LineDivider />
        {/* <TextIcon
          icon={imagePath.icWallet}
          title={strings.MONEY_BACK_GUARANTEE}
        />
        <LineDivider /> */}
        <TextIcon icon={imagePath.icSecure} title={strings.DELIVERY_INCLUDED} />
      </View>
    );
  }

  function renderSimilarListings() {
    return (
      <FlatList
        numColumns={2}
        data={dummyData.myFavorites}
        keyExtractor={item => `${item.id}`}
        contentContainerStyle={[
          styles.myFavouritesContainerStyle,
          {paddingBottom: verticalScale(10)},
        ]}
        renderItem={({item, index}) =>
          renderSimilarListingsDetails(item, index)
        }
      />
    );
  }

  function renderOtherItemsBySeller() {
    return (
      <FlatList
        numColumns={2}
        data={dummyData.myFavorites}
        keyExtractor={item => `${item.id}`}
        contentContainerStyle={[
          styles.myFavouritesContainerStyle,
          {paddingBottom: verticalScale(10)},
        ]}
        renderItem={({item, index}) =>
          renderSimilarListingsDetails(item, index)
        }
      />
    );
  }

  function renderPriceAndBuyNowButton() {
    return (
      <View style={[styles.priceAndButtonContainer, {marginBottom: 0}]}>
        {/* price of product */}
        <View>
          {/* <Text style={styles.totalPrice}>{strings.TOTAL_PRICE}</Text> */}
          <Text style={styles.totalPriceCount}>
            {addPoundSymbol(productDetail?.price?.toString())}
          </Text>
        </View>
      </View>
    );
  }

  function renderReviews() {
    return (
      <View style={styles.reviewsContainer}>
        <Text style={styles.categoryText}>Seller Reviews</Text>
        <FlatList
          data={ratings}
          renderItem={({item}) => <ReviewItem review={item} />}
          keyExtractor={item => item._id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }

  const handleSendOffer = async () => {
    if (price.trim() !== '') {
      await dispatch(
        accessChat({
          productId: productDetail?._id,
          userId: productDetail?.userId,
          callSocket: async (id: any) => {
            console.log('connect user');
            await socket.emit('join chat', id);

            await dispatch(
              sendMessageAction({
                chatId: id,
                content: '',
                price: price,
                mediaUrl: '',
              }),
            );
            setShowMakeOfferModal(false);
            navigation.navigate(navigationStrings.MESSAGE_PLAYGROUND, {
              item: productDetail,
              key: 'productDetail',
              offerSend: true,
            });
          },
        }),
      );
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{flex: 1, backgroundColor: colors.white}}>
      {showMakeOfferModal && (
        <MakeOfferModal
          productDetail={productDetail}
          isVisible={showMakeOfferModal}
          price={price}
          onChangePrice={(text: string) => setPrice(text)}
          onSendOffer={() => {
            console.log('test');
            handleSendOffer();
          }}
          onClose={() => setShowMakeOfferModal(false)}
        />
      )}
      {renderProductImageCarousel()}
      {renderProductDetails()}

      {!productDetail?.productBought &&
      productDetail.userId !== state.userDetails._id ? (
        renderButtons()
      ) : (
        <>
          {!productDetail?.productBought && (
            <View
              style={[
                styles.buttonsContainer,
                {
                  width: widthToDp(90),
                },
              ]}>
              <View>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: colors.primaryColor,
                    width: widthToDp(90),
                    borderRadius: 100,
                    paddingVertical: 13,
                    // height: 50,
                  }}
                  onPress={() => {
                    if (productDetail?.boosted) {
                      return;
                    } else {
                      navigation.navigate('BoostProduct', {
                        productDetail: productDetail,
                      });
                    }
                  }}>
                  <Text
                    style={[
                      styles.labelStyle,
                      {
                        color: colors.white,
                      },
                    ]}>
                    {productDetail?.boosted
                      ? 'Supercharged'
                      : 'Supercharge This Listing'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </>
      )}

      <Text style={styles.postedText}>
        Posted {getRelativeTime(productDetail?.createdAt)}
      </Text>
      {renderPriceAndBuyNowButton()}

      {/* {state?.myReviews?.map((item: any, index: any) => {
        return (
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View
              style={{
                width: widthToDp(100),
                height: heightToDp(40),
              }}>
              {renderUserCard(item, index)}
            </View>
          </ScrollView>
        );
      })} */}

      {renderReviews()}
      {sellerProducts && sellerProducts.length > 0 && (
        <View
          style={{
            // paddingHorizontal: 16,
            paddingTop: 10,
          }}>
          <Text style={styles.categoryText}>Seller Items</Text>
          <FlatList
            data={sellerProducts}
            keyExtractor={item => `${item.id}`}
            numColumns={2} // Display in two columns
            columnWrapperStyle={{
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
            contentContainerStyle={[
              styles.myFavouritesContainerStyle2,
              {
                // paddingBottom:
                //   Platform.OS === 'ios'
                //     ? verticalScale(254)
                //     : verticalScale(200),
              },
            ]}
            renderItem={({item, index}) => (
              <MyProductCard
                item={item}
                navigation={navigation}
                index={index}
              />
            )}
          />
        </View>
      )}

      {/* <Text style={styles.description}>{strings.DESCRIPTION}</Text> */}
      <Text
        style={[
          styles.engineer,
          {
            fontWeight: 'bold',
            color: 'black',
            fontSize: 14,
          },
        ]}>
        {productDetail?.description}
      </Text>
      {renderBigBox()}
      <View
        style={{
          marginBottom: verticalScale(30),
        }}
      />
      {/* <View style={styles.categoryTextContainer}>
        <Text style={styles.categoryText}>{strings.SIMILAR_LISTINGS}</Text>
        <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
      </View> */}

      {/* {renderSimilarListings()} */}
      {/* <View style={styles.categoryTextContainer}>
        <Text style={styles.categoryText}>
          {strings.OTHER_ITEMS_BY_THE_SELLER}
        </Text>
        <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
      </View> */}
      {/* {renderOtherItemsBySeller()} */}
    </ScrollView>
  );
};

export default ProductDetail;
