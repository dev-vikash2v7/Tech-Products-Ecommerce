import {
  View,
  Text,
  SafeAreaView,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {FC, useEffect, useRef, useState} from 'react';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import navigationStrings from '../../../constants/navigationStrings';
import styles from './styles';
import FilterModal from './FilterModal';
import colors from '../../../styles/colors';
import {moderateScale, scale} from '../../../styles/responsiveSize';
import {getProductsByCategory} from '../../../redux/actions/productAction';
import {useDispatch, useSelector} from 'react-redux';
import MyProductCard from '../../../Components/MyProductCard';
import {placeholderProduct} from '../../../constants/constants';

//@ts-ignore
import _ from 'lodash';
import { baseURL } from '../../../utils/ApiUtils';
import axios from 'axios';
import { widthToDp } from '../../../utils/responsive';
import { accessChat } from '../../../redux/actions/chatActions';
import { socket } from '../../../services/store/SocketIO';

interface CategoryDetailsProps {
  navigation: any;
  route: any;
}

const CategoryDetails: FC<CategoryDetailsProps> = ({navigation, route}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const {categoryDetail} = route.params;
  const [loading, setLoading] = useState(true);
  const [showFilterButton, setShowFilterButton] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterValues, setFilterValues] = useState<any>({});

  const [bannerLoading, setBannerLoading] = useState(false);


  const [banners, setBanners] = useState<any>([]);

  const textInputRef: any = useRef(null);


  const callGetAllProducts = async () => {
    await dispatch(
      getProductsByCategory({
        category: categoryDetail?.name,
        setLoading: () => setLoading(false),
      }),
    );
  };

  const getBannersByCategory = async () => {

    setBannerLoading(true)
    try{
      let resp = await axios.get(`${baseURL}/boost-listings/boost-listings-by-category?category=${categoryDetail?.name}`);
      console.log(resp.data.data)
      setBanners(resp.data.data)
      setBannerLoading(false)
    }
    catch(err){
      console.error('err' , err)
    }
    setBannerLoading(false)
  };








  function renderBoostedItemsDetails(item: any, index: number) {
    const {product} = item;

    const {title, price, description} = product;

    if (!title || !price) return;

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(navigationStrings.PRODUCT_DETAIL, {
            productDetail: item?.product,
          });
        }}
        key={`${item._id}`}
        activeOpacity={0.8}
        style={{
          flex: 1,
          backgroundColor: colors.backgroundDiscountCard,
          marginRight: index === state?.boostedProducts.length - 1 ? 0 : 12,
          width: widthToDp(75),
          height: 160,
          borderRadius: 10,
          justifyContent: 'center',
          alignContent: 'center',
          alignItems: 'center',
          alignSelf: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <View style={{width: widthToDp(40), padding: 10, paddingTop: 0}}>
            {/* {item?.product?.discountedPrice && ( */}
            <Text
              style={{
                fontSize: 25,
                fontWeight: 'bold',
                color: 'black',
                
                // marginBottom: 8,
              }}>
              {item?.product?.discountedPrice}
            </Text>
            <Text
              numberOfLines={1} // Limit the title to 1 line
              ellipsizeMode="tail"
              style={{
                fontSize: 18,
                marginBottom: 8,
                color: 'black',
                fontWeight: '500',
              }}>
              {item?.product?.title}
            </Text>

            {/* Price */}
            <Text
              numberOfLines={1}
              style={{
                fontSize: 14,
                color: colors.textColor,
              }}>
              {item?.product?.description}
            </Text>

            <Text
              numberOfLines={1}
              style={{
                fontSize: 14,
                color: colors.textColor,
                marginTop: 5,
                marginBottom: 5,
                textDecorationLine: item?.product?.discount
                  ? 'line-through'
                  : 'none',
              }}>
              £{item?.product?.price}
            </Text>

            <TouchableOpacity
              onPress={async () => {
                if (item.product) {
                  const productDetail = item.product;

                  if (productDetail) {
                    await dispatch(
                      accessChat({
                        productId: productDetail?._id,
                        userId: productDetail?.userId,
                        callSocket: async (id: any) => {
                          console.log('connect user');
                          await socket.emit('join chat', id);

                          navigation.navigate(
                            navigationStrings.MESSAGE_PLAYGROUND,
                            {
                              item: productDetail,
                              key: 'productDetail',
                            },
                          );
                        },
                      }),
                    );
                  }
                }
              }}
              style={{
                width: widthToDp(24),
                // paddingHorizontal: 15,
                paddingVertical: 8,
                borderRadius: moderateScale(19),
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.black,
              }}>
              <Text
                style={{
                  color: colors.white,
                  fontSize: 12,
                  fontWeight: 'bold',
                }}>
                Chat now
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'center', // This centers the child components vertically within the container
              alignItems: 'center',
            }}>
            <Image
              resizeMode="cover"
              source={{
                uri: item?.product?.images[0]
                  ? item?.product?.images[0]
                  : placeholderProduct,
              }}
              style={{
                width: 120,
                height: 120,
                borderRadius: 10,
                marginEnd: 15,
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  }





































  function renderBoostedItems() {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}>
        {banners.map((item: any, index: any) =>
          renderBoostedItemsDetails(item, index),
        )}
      </ScrollView>
    );
  }




  async function render(){

    await getBannersByCategory()
   await callGetAllProducts();

  }


  useEffect(() => {
    render()
  }, []);




  // Handler

  const handleFilterChange = (newFilterValues: any) => {
    setFilterValues(newFilterValues);

    dispatch(
      getProductsByCategory({
        category: categoryDetail?.name,
        searchText: searchText,
        filters: newFilterValues,
        setLoading: () => setLoading(false),
      }),
    ); // Pass the updated filter values
    setShowFilterModal(false);
  };

  const handleSearchFocus = () => {
    setShowFilterButton(false);
  };

  const handleSearchBlur = () => {
    setShowFilterButton(true);
  };

  const handleFilterPress = () => {
    setShowFilterModal(true);
  };

  const handleClearSearch = () => {
    setSearchText('');
    setShowFilterButton(true);
    textInputRef.current.blur();
  };

  const debouncedSearch = _.debounce((searchText: string) => {
    // Dispatch the action here
    if (searchText) {
      dispatch(
        getProductsByCategory({
          category: categoryDetail?.name,
          searchText: searchText,
          filters: filterValues,
          setLoading: () => setLoading(false),
        }),
      ); // Pass the updated filter values
    }
  }, 500); // Adjust the debounce delay as needed

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    debouncedSearch(text);
  };

 

  // Render

  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={categoryDetail?.name}
      />
    );
  }

  function renderSearchBarWithFilter() {
    return (
      <View style={styles.searchFilterContainer}>
        {/* Search Bar */}
        <View
          style={[
            styles.searchBarContainer,
            {
              width: showFilterButton ? moderateScale(260) : moderateScale(326),
            },
          ]}>
          {/* searchIcon */}
          <View style={styles.searchIcon}>
            <Image
              resizeMode="contain"
              source={imagePath.icSearch}
              style={styles.searchStyle}
            />
          </View>
          {/* Search Text */}
          <View style={styles.searchTextContainer}>
            <TextInput
              ref={textInputRef}
              value={searchText}
              onChangeText={handleSearchChange}
              style={styles.textInputSearch}
              placeholder={strings.SEARCH}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              placeholderTextColor={colors.placeHolderTextColor}
            />
          </View>
          {showFilterButton ? null : (
            <TouchableOpacity
              onPress={handleClearSearch}
              style={[styles.searchIcon, {left: scale(-15)}]}>
              <Image
                resizeMode="contain"
                source={imagePath.icClose}
                style={styles.searchStyle}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Icon */}
        {showFilterButton && (
          <TouchableOpacity
            onPress={handleFilterPress}
            activeOpacity={0.8}
            style={styles.filterIconContainer}>
            <Image
              resizeMode="contain"
              source={imagePath.icFilterIcon}
              style={styles.filterImageStyle}
            />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  



  function renderItems() {
    return (
      <>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            numColumns={2}
            data={state?.productByCategory}
            keyExtractor={item => `${item.id}`}
            contentContainerStyle={[
              styles.myFavouritesContainerStyle,
              {
                paddingBottom: 0,
                marginBottom: state?.favProducts?.length == 0 ? 180 : 0,
              },
            ]}
            renderItem={({item, index}) => (
              <View
                style={{
                  flex: 1,
                  marginRight: index % 2 === 0 ? scale(12) : scale(12),
                  marginLeft: index % 2 === 0 ? scale(12) : scale(6),
                }}>
                <MyProductCard
                  item={item}
                  navigation={navigation}
                  index={index}
                />
              </View>
            )}
          />
        )}
      </>
    );
  }






  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Filter */}
        {showFilterModal && (
          <FilterModal
            isVisible={showFilterModal}
            onClose={() => setShowFilterModal(false)}
            onFilterChange={handleFilterChange}
            filterValues={filterValues}
          />
        )}
        {renderHeader()}
        {renderSearchBarWithFilter()}


{!bannerLoading &&   (banners && banners.length > 0)  && renderBoostedItems() }


        {renderItems()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CategoryDetails;
