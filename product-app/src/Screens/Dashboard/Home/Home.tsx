import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ActivityIndicator,
  Platform,
  ImageBackground,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import styles from './styles';
import {
  height,
  moderateScale,
  scale,
  verticalScale,
} from '../../../styles/responsiveSize';
import {dummyData, strings, imagePath} from '../../../constants';
import FilterModal from './FilterModal';
import colors from '../../../styles/colors';
import navigationStrings from '../../../constants/navigationStrings';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {
  getAllProducts,
  getMyFavs,
  getMyRecents,
} from '../../../redux/actions/productAction';
import {getSessionInfo} from '../../../redux/actions/verificationAction';
import MyProductCard from '../../../Components/MyProductCard';
import {socket} from '../../../services/store/SocketIO';

//@ts-ignore
import _ from 'lodash';
import {getBoostedProducts} from '../../../redux/actions/bootListingActions';
import {heightToDp, widthToDp} from '../../../utils/responsive';
import {placeholderProduct} from '../../../constants/constants';
import {accessChat} from '../../../redux/actions/chatActions';

const Home: React.FC = () => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);

  const navigation: any = useNavigation();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showFilterButton, setShowFilterButton] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [filterValues, setFilterValues] = useState<any>({});

  const textInputRef: any = useRef(null);

  const callGetMyFavs = async () => {
    await dispatch(getMyFavs({setLoading: () => setLoading(false)}));
  };

  const callGetMyRecents = async () => {
    await dispatch(getMyRecents({setLoading: () => setLoading(false)}));
  };

  const callGetSessionInfo = async () => {
    dispatch(getSessionInfo());
  };

  const callgetBoostedProducts = async () => {
    dispatch(getBoostedProducts({setLoading: () => setLoading(false)}));
  };

  socket.emit('connection', async arg => {
    console.log('connect user');
  });

  useEffect(() => {
    callGetMyRecents();
    callGetMyFavs();
    callGetSessionInfo();
    callgetBoostedProducts();
  }, []);

  useEffect(() => {
    // Fetch search results and update state when searchText changes
    if (searchText) {
      setShowSearchResults(true); // Show search results section
    } else {
      setShowSearchResults(false); // Hide search results section
    }
  }, [searchText]);

  // Handlers

  const handleSearchBarClick = () => {
    navigation.navigate(navigationStrings.SEARCH_FILTER_PAGE); // Navigate to the new page
  };

  // Function to update filter values
  const handleFilterChange = (newFilterValues: any) => {
    setFilterValues(newFilterValues);
    dispatch(getAllProducts(searchText, newFilterValues)); // Pass the updated filter values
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
    console.log('Clear button pressed');
    setSearchText('');
    setShowFilterButton(true);
    textInputRef.current.blur();
  };

  const debouncedSearch = _.debounce((searchText: string) => {
    // Dispatch the action here
    if (searchText) {
      dispatch(getAllProducts(searchText, filterValues));
    }
  }, 500); // Adjust the debounce delay as needed

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    if (text === '') {
      setShowSearchResults(false); // Hide search results section if search text is empty
    }
    debouncedSearch(text);
  };

  const handleViewAllCategories = () => {
    navigation.navigate(navigationStrings.ALL_CATEGORIES_PAGE); // Navigate to the new page
  };

  // Helpers

  function renderBoostedItemsDetails(item: any, index: number) {
    const {product} = item;

    if (!product) return;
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

  function renderSearchBarWithFilter() {
    return (
      <View style={styles.searchFilterContainer}>
        {/* Search Bar */}
        <TouchableOpacity onPress={handleSearchBarClick}>
          <View
            style={[
              styles.searchBarContainer,
              {
                width: moderateScale(326),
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
              {/* <Text
                style={[
                  styles.textInputSearch,
                  {
                    paddingTop: 17,
                    color: colors.placeHolderTextColor,
                  },
                ]}>
                Search...
              </Text> */}
              <TextInput
                selectTextOnFocus={false}
                editable={true}
                ref={textInputRef}
                value={searchText}
                onChangeText={handleSearchBarClick}
                style={styles.textInputSearch}
                placeholder={strings.SEARCH}
                onFocus={handleSearchBarClick}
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
        </TouchableOpacity>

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

  function renderCategoriesDetails(item: any, index: number) {
    return (
      <View key={`CategoriesDetails-${index}`}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(navigationStrings.CATEGORY_DETAILS, {
              categoryDetail: item,
            })
          }
          activeOpacity={0.8}
          key={`${item.id}`}
          style={{
            backgroundColor: colors.white,
            height: moderateScale(60),
            width: moderateScale(60),
            marginLeft: index === 0 ? scale(24) : scale(23),
            marginRight:
              index === dummyData.categories.length - 1 ? scale(24) : scale(0),
            paddingHorizontal: 8,
            borderRadius: moderateScale(12),
            shadowColor: '#000000',
            shadowOffset: {width: 0, height: 4},
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 4,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            resizeMode="contain"
            source={item?.icon || ''}
            style={styles.categoryImage}
          />
        </TouchableOpacity>
        <Text style={styles.nameStyle}>{item?.name}</Text>
      </View>
    );
  }

  function renderBoostedItems() {
    const validBoostedProducts =
      state?.boostedProducts?.filter(item => {
        const {product} = item;
        return product && product.title && product.price;
      }) || [];

    const displayCount = Math.min(4, validBoostedProducts.length);

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}>
        {validBoostedProducts
          .slice(0, displayCount)
          .map((item: any, index: any) =>
            renderBoostedItemsDetails(item, index),
          )}
        {validBoostedProducts.length > 4 && (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(navigationStrings.SUPERCHARGED_LISTINGS);
            }}
            style={{
              width: widthToDp(70),
              height: 160,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'lightgray',
              borderRadius: 10,
              marginTop: 8,
            }}>
            <Text>View All</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    );
  }

  function renderCategories() {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryCont}>
        {dummyData.categories.map((item, index) =>
          renderCategoriesDetails(item, index),
        )}
      </ScrollView>
    );
  }

  function renderMyFavourites() {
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

  function renderSuperchargeListing() {
    return (
      <FlatList
        numColumns={2}
        data={state?.boostedProducts.slice(0, 4)}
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
              marginRight: index % 2 === 0 ? scale(12) : scale(12),
              marginLeft: index % 2 === 0 ? scale(12) : scale(6),
            }}>
            <MyProductCard
              item={item.product}
              navigation={navigation}
              index={index}
              boostedProduct={true}
            />
          </View>
        )}
      />
    );
  }

  function renderRecentlyViewedItems() {
    const reversedRecentProducts = [...state?.recentProducts].reverse();

    return (
      <>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            numColumns={2}
            data={reversedRecentProducts}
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
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentInset={{bottom: 200}}
      style={styles.container}>
      {/* Filter */}

      {showFilterModal && (
        <FilterModal
          isVisible={showFilterModal}
          onClose={() => setShowFilterModal(false)}
          onFilterChange={handleFilterChange}
          filterValues={filterValues}
        />
      )}

      {renderSearchBarWithFilter()}

      {showSearchResults && (
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 24,
          }}>
          <Text style={styles.categoryText}>Search Results</Text>
          <FlatList
            data={state?.products}
            keyExtractor={item => `${item.id}`}
            numColumns={2} // Display in two columns
            columnWrapperStyle={{
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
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

      {/* // boosted item */}
      {state?.boostedProducts?.length > 0 && renderBoostedItems()}

      <View style={styles.categoryTextContainer}>
        <Text style={styles.categoryText}>{strings.CATEGORIES}</Text>
        <TouchableOpacity onPress={handleViewAllCategories}>
          <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
        </TouchableOpacity>
        {/* <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text> */}
      </View>

      {renderCategories()}

      {state?.recentProducts?.length > 0 ? (
        <>
          <View style={styles.categoryTextContainer}>
            <Text style={styles.categoryText}>
              {strings.RECENTLY_VIEWED_ITEMS}
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate(
                  navigationStrings.RECENTLY_VIEWED_ITEMS_PAGE,
                )
              }>
              <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
            </TouchableOpacity>
          </View>
          {renderRecentlyViewedItems()}
        </>
      ) : (
        <Text></Text>
      )}

      {state?.favProducts?.length > 0 ? (
        <>
          <View style={styles.categoryTextContainer}>
            <Text style={styles.categoryText}>{strings.MY_FAVOURITES}</Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate(navigationStrings.MY_FAVORITES)
              }>
              <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
            </TouchableOpacity>
          </View>
          {renderMyFavourites()}
        </>
      ) : (
        <View />
      )}

      {/* {state?.boostedProducts?.length > 0 ? (
        <>
          <View style={styles.categoryTextContainer}>
            <Text style={styles.categoryText}>
              {strings.SUPERCHARGED_LISTINGS}
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate(navigationStrings.SUPERCHARGED_LISTINGS)
              }>
              <Text style={styles.SeeAll}>{strings.VIEW_ALL}</Text>
            </TouchableOpacity>
          </View>
          {renderSuperchargeListing()}
        </>
      ) : (
        <View />
      )} */}
    </ScrollView>
  );
};

export default Home;
