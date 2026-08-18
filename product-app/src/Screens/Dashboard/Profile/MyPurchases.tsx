import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {FC, useEffect} from 'react';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import styles from './styles';
import {verticalScale} from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {getMyTransactions} from '../../../redux/actions/TransactionActions';
import {placeholderProduct} from '../../../constants/constants';

interface MyPurchasesProps {
  navigation: any;
}

const MyPurchases: FC<MyPurchasesProps> = ({navigation}) => {
  const state = useSelector(state => state?.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getMyTransactions());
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
                item?.productId?.images[0] &&
                item?.productId?.images[0] !== 'null'
                  ? item?.productId?.images[0]
                  : placeholderProduct,
            }}
            style={[
              styles.productImage,
              {
                borderWidth: 2,
                borderColor: '#9f0000',
                resizeMode: 'cover',
              },
            ]}
          />
          {/* <TouchableOpacity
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
          </TouchableOpacity> */}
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
          label={strings.MY_PURCHASES}
          customLabelStyle={{paddingRight: verticalScale(120)}}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {state?.myTransactions?.length ? (
        <FlatList
          numColumns={2}
          data={state?.myTransactions}
          keyExtractor={item => `${item._id}`}
          contentContainerStyle={[
            styles.myFavouritesContainerStyle,
            {paddingBottom: verticalScale(10)},
          ]}
          renderItem={({item, index}) => renderMyListingsDetails(item, index)}
        />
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

export default MyPurchases;
