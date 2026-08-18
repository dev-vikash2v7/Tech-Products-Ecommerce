import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {imagePath} from '../constants';
import navigationStrings from '../constants/navigationStrings';
import {getMyFavs, toggleFavourite} from '../redux/actions/productAction';

import styles from '../Screens/Dashboard/Home/styles';

import {placeholderProduct} from '../constants/constants';

function MyProductCard({item, index, navigation , boostedProduct} : {item : any, index:number, navigation :any, boostedProduct ?: boolean}) {

  const state = useSelector(state => state?.auth);

  const dispatch = useDispatch();

  const callToggleFavourite = async () => {
    dispatch(
      toggleFavourite({
        productId: item?._id,
        getMyFavs: () => dispatch(getMyFavs()),
      }),
    );
  };

  return (

    <TouchableOpacity
      key={index}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate(navigationStrings.PRODUCT_DETAIL, {
          productDetail: item,
        })
      }
      style={styles.productCard}
      >

      {/* Product Image  */}
      <View>
        <Image
          resizeMode="contain"
          source={{
            uri:
              item?.images[0] && item?.images[0] !== 'null'
                ? item?.images[0]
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

        <TouchableOpacity
          onPress={() => {
            callToggleFavourite();
          }}
          //   activeOpacity={0.8}
          style={styles.heartIconContainer}>
          <Image
            resizeMode="contain"
            // source={imagePath.icLove}
            source={
              state?.userDetails?.favourites?.includes(item?._id)
                ? imagePath.icFilledHeart
                : imagePath.icUnfilledHeart
            }
            style={[
              styles.imgLoveStyle,
              {
                tintColor: state?.userDetails?.favourites?.includes(item?._id)
                  ? 'red'
                  : 'white',
              },
            ]}
          />
        </TouchableOpacity>
      </View>

      {/* Name */}

      <Text
        numberOfLines={1} // Limit the title to 1 line
        ellipsizeMode="tail"
        style={[
          styles.nameAndPrice,
          {
            fontSize: 15,
          },
        ]}>
        {item?.title}
      </Text>
      <Text
        style={[
          styles.nameAndPrice,
          {
            fontSize: 13,
          },
        ]}>
        {item?.currencySymbol} {item?.price}
      </Text>

      {/* Details */}

      <Text
        numberOfLines={2}
        ellipsizeMode="tail"
        style={[
          styles.detailsStyle,
          {
            justifyContent: 'center',
            minHeight: 40,
          },
        ]}>
        {item?.description}
      </Text>

      {/* Price */}
    </TouchableOpacity>
  );
}

export default MyProductCard;
