import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {ButtonWithIcon, TextButton} from '../../../Components';
import {imagePath, strings} from '../../../constants';
import styles from './styles';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import {
  deleteProduct,
  getMyProducts,
} from '../../../redux/actions/productAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../../../styles/colors';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

interface MyListingsProps {
  navigation: any;
}

const MyListings: FC<MyListingsProps> = ({}) => {
  const navigation = useNavigation();
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const user: any = useSelector((state: any) => state?.auth?.userDetails);

  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false); // Add refreshing state

  useEffect(() => {
    gettingAllProducts();
  }, []);

  // Handlers

  const deleteProductItem = async (id: string) => {
    try {
      setLoading(true);
      const response = await deleteProduct(id);
      console.log(response);
      setLoading(false);
      await dispatch(
        getMyProducts({
          setLoading: () => setLoading(false),
        }),
      );
    } catch (error) {
      console.error('Error Deleting Product:', error);
    }
  };

  const gettingAllProducts = async () => {
    setLoading(true);
    await dispatch(
      getMyProducts({
        setLoading: () => {
          setLoading(false);
          setRefreshing(false);
        },
      }),
    );
  };
  // helpers
  function renderMyListingsDetails(item: any, index: number) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate(navigationStrings.PRODUCT_DETAIL, {
            productDetail: item,
            key: 'myListings',
          })
        }
        style={[styles.productCard, {}]}>
        {/* Product Image  */}
        <View style={styles.imageAlignment}>
          <Image
            source={{uri: item.images[0]}}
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
            onPress={() =>
              navigation.navigate(navigationStrings.EDIT_ITEM, {
                productDetail: item,
              })
            }
            activeOpacity={0.8}
            style={[styles.editDelBtnContainer, {}]}>
            <Image
              resizeMode="contain"
              source={imagePath.icEdit}
              style={[styles.editDelBtn, {}]}
              tintColor={colors.black}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Delete Listing', // Alert Title
                'Do you want to Delete this Listing?', // Alert Message
                [
                  {
                    text: 'No',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  {
                    text: 'Yes',
                    onPress: () => deleteProductItem(item._id),
                  },
                ],
                {cancelable: false}, // This prevents the alert from being dismissed by tapping outside of it
              );
            }}
            activeOpacity={0.8}
            style={[styles.editDelBtnContainer, {right: scale(45)}]}>
            <Image
              resizeMode="contain"
              source={imagePath.icDelete}
              style={styles.editDelBtn}
              tintColor={colors.black}
            />
          </TouchableOpacity>
        </View>

        {/* Name */}

        <Text style={styles.nameAndPrice}>{item.title}</Text>

        {/* Details */}

        <Text style={styles.detailsStyle}>{item.description}</Text>

        {/* Price */}
        <Text style={styles.nameAndPrice}>
          {item.currencySymbol}
          {item.price}
        </Text>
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
          label={strings.MY_LISTINGS}
          //   customLabelStyle={styles.verifyYourself}
        />
      </View>
    );
  }

  const onRefresh = () => {
    setRefreshing(true); // Start the refreshing indicator
    gettingAllProducts(); // Call your data fetching function

    // You may also want to reset the refreshing state after the data is fetched
    // For example, in gettingAllProducts() function, you can setRefreshing(false) once data is fetched.
  };

  function renderMyListings() {
    return (
      <>
        {loading ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size="small" color={colors.mainRed} />
          </View>
        ) : state?.myProducts?.length > 0 ? (
          <FlatList
            refreshControl={
              // Add the RefreshControl component
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[colors.mainRed]} // You can customize the colors
                tintColor={colors.mainRed}
              />
            }
            numColumns={2}
            data={state?.myProducts}
            keyExtractor={item => `${item._id}`}
            contentContainerStyle={[
              styles.myFavouritesContainerStyle,
              {paddingBottom: verticalScale(10)},
            ]}
            renderItem={({item, index}) => (
              <View
                style={{
                  flex: 1,
                  // margin: scale(12),
                  marginRight: index % 2 === 0 ? scale(12) : scale(12),
                  marginLeft: index % 2 === 0 ? scale(12) : scale(6),
                }}>
                {renderMyListingsDetails(item, index)}
              </View>
            )}
          />
        ) : (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <FastImage
              source={imagePath.icNoProduct}
              style={styles.noProductImage}
            />
            <Text style={styles.emptyShelves}>{strings.EMPTY_SHELVES}</Text>
          </View>
        )}
      </>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderMyListings()}
      <TextButton
        label={strings.ADD_NEW_LISTING}
        buttonContainerStyle={styles.buttonContainerStyle}
        labelStyle={styles.labelStyle2}
        onPress={() => {
          if (user?.isVerified) {
            navigation.navigate(navigationStrings.SELL_YOUR_ITEM);
          } else {
            navigation.navigate(navigationStrings.VERIFY_YOURSELF);
          }
        }}
      />
    </SafeAreaView>
  );
};

export default MyListings;
