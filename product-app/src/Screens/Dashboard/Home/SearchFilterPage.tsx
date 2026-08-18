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
import {
  getAllProducts,
  getProductsByCategory,
} from '../../../redux/actions/productAction';
import {useDispatch, useSelector} from 'react-redux';
import MyProductCard from '../../../Components/MyProductCard';

//@ts-ignore
import _ from 'lodash';

interface CategoryDetailsProps {
  navigation: any;
  route: any;
}

const SearchFilterPage: FC<CategoryDetailsProps> = ({navigation, route}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showFilterButton, setShowFilterButton] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterValues, setFilterValues] = useState<any>({});

  const [showSearchResults, setShowSearchResults] = useState(false);

  const textInputRef: any = useRef(null);

  useEffect(() => {
    textInputRef.current?.focus();
  }, []);

  // const callGetAllProducts = async () => {
  //   await dispatch(
  //     getProductsByCategory({
  //       category: categoryDetail?.name,
  //       setLoading: () => setLoading(false),
  //     }),
  //   );
  // };

  // useEffect(() => {
  //   callGetAllProducts();
  // }, []);

  // Handler

  const debouncedSearch = _.debounce((searchText: string) => {
    // Dispatch the action here
    if (searchText) {
      dispatch(getAllProducts(searchText, filterValues));
    }
  }, 500); // Adjust the debounce delay as needed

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
    setSearchText('');
    setShowFilterButton(true);
    textInputRef.current.blur();
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    debouncedSearch(text);
  };

  useEffect(() => {
    // Fetch search results and update state when searchText changes
    if (searchText) {
      setShowSearchResults(true); // Show search results section
    } else {
      setShowSearchResults(false); // Hide search results section
    }
  }, [searchText]);

  //Helper

  function renderBannerImagesDetails(item: any, index: number) {
    return (
      <TouchableOpacity
        key={`${item.id}`}
        activeOpacity={0.8}
        style={{
          backgroundColor: colors.white,
          marginRight: index === dummyData.bannerImages.length - 1 ? 12 : 0,
        }}>
        <Image
          resizeMode="cover"
          source={item?.imgBanner}
          style={[
            styles.bannerImageStyle,
            {marginLeft: index === 0 ? 0 : scale(16)},
          ]}
        />
      </TouchableOpacity>
    );
  }

  // Render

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
              placeholderTextColor={'grey'}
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

  function renderBannerImages() {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}>
        {dummyData.bannerImages.map((item, index) =>
          renderBannerImagesDetails(item, index),
        )}
      </ScrollView>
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
            data={state?.products}
            keyExtractor={item => `${item.id}`}
            contentContainerStyle={styles.itemContainerStyle}
            renderItem={({item, index}) => (
              <MyProductCard
                item={item}
                navigation={navigation}
                index={index}
              />
            )}
          />
        )}
      </>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={'Search'}
      />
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

        {renderSearchBarWithFilter()}
        {/* {renderBannerImages()} */}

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
        {/* {renderItems()} */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchFilterPage;
