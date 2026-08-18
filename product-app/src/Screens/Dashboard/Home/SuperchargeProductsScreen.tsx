import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {getMyRecents} from '../../../redux/actions/productAction';
import MyProductCard from '../../../Components/MyProductCard';
import {useNavigation} from '@react-navigation/native';
import {ButtonWithIcon} from '../../../Components';
import styles from './styles';
import colors from '../../../styles/colors';
import {dummyData, imagePath, strings} from '../../../constants';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import {widthToDp} from '../../../utils/responsive';
import {getBoostedProducts} from '../../../redux/actions/bootListingActions';

const SuperchargeProductsScreen: React.FC = () => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const navigation: any = useNavigation();

  const [loading, setLoading] = useState(true); // Local loading state

  const validBoostedProducts =
    state?.boostedProducts?.filter(item => {
      const {product} = item;
      return product && product.title && product.price;
    }) || [];

  const callGetMyRecents = async () => {
    await dispatch(getBoostedProducts({setLoading: () => setLoading(false)}));
  };

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrowCategory}
          label={strings.SUPERCHARGED_LISTINGS}
          customLabelStyle={{width: widthToDp(100), textAlign: 'center'}}
        />
      </View>
    );
  }

  useEffect(() => {
    callGetMyRecents();
  }, []);

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          paddingBottom: 60,
        },
      ]}>
      {renderHeader()}
      {loading ? (
        <ActivityIndicator />
      ) : validBoostedProducts.length > 0 ? (
        <View style={{}}>
          <FlatList
            numColumns={2}
            data={validBoostedProducts}
            keyExtractor={item => `${item.id}`}
            contentContainerStyle={[
              styles.myFavouritesContainerStyle,
              {
                paddingBottom: 0,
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
                />
              </View>
            )}
          />
        </View>
      ) : (
        <Text>No items.</Text>
      )}
    </SafeAreaView>
  );
};

export default SuperchargeProductsScreen;
