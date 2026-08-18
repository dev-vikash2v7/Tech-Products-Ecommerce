import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  Platform,
  ActivityIndicator,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import styles from './styles';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import {useDispatch, useSelector} from 'react-redux';
import {getMyFavs} from '../../../redux/actions/productAction';
import MyProductCard from '../../../Components/MyProductCard';
import FastImage from 'react-native-fast-image';
import {placeholderProduct} from '../../../constants/constants';

interface MyFavoritesProps {
  navigation: any;
}

const MyFavorites: FC<MyFavoritesProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);

  const [loading, setLoading] = useState(true);

  const callGetMyFavs = async () => {
    await dispatch(getMyFavs({setLoading: () => setLoading(false)}));
  };

  useEffect(() => {
    callGetMyFavs();
  }, []);

  // helpers
  function renderMyListingsDetails(item: any, index: number) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate(navigationStrings.PRODUCT_DETAIL, {
            productDetail: item?.productId,
          })
        }
        style={styles.productCard}>
        {/* Product Image  */}
        <View>
          <Image
            resizeMode="contain"
            source={{
              uri:
                item?.productId?.images?.length > 0
                  ? item?.productId?.images[0]
                  : placeholderProduct,
            }}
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

        <Text style={styles.nameAndPrice}>{item?.productId?.title}</Text>

        {/* Details */}

        <Text style={styles.detailsStyle}>{item?.productId?.description}</Text>

        {/* Price */}

        <Text style={styles.nameAndPrice}>£{item?.productId?.price}</Text>
      </TouchableOpacity>
    );
  }
  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.MY_FAVOURITE}
          customLabelStyle={{paddingRight: verticalScale(120)}}
        />
      </View>
    );
  }

  function renderMyListings() {
    return (
      <FlatList
        numColumns={2}
        data={state?.favProducts}
        keyExtractor={item => `${item.id}`}
        contentContainerStyle={[
          styles.myFavouritesContainerStyle,
          {
            paddingBottom:
              Platform.OS === 'ios' ? verticalScale(254) : verticalScale(180),
          },
        ]}
        renderItem={({item, index}) => (
          <View
            style={{
              flex: 1,
              // margin: scale(12),
              marginRight: index % 2 === 0 ? scale(12) : scale(12),
              marginLeft: index % 2 === 0 ? scale(12) : scale(6),
            }}>
            <MyProductCard item={item} navigation={navigation} index={index} />
          </View>
        )}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {loading ? (
        <ActivityIndicator />
      ) : state?.favProducts?.length > 0 ? (
        renderMyListings()
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <FastImage
            source={imagePath.icNoProduct}
            style={styles.noProductImage}
          />
          <Text style={styles.emptyShelves}>{strings.EMPTY_SHELVES}</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default MyFavorites;
