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
import {dummyData, imagePath} from '../../../constants';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import {widthToDp} from '../../../utils/responsive';

const RecentlyViewedScreen: React.FC = () => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const navigation: any = useNavigation();

  const [loading, setLoading] = useState(true); // Local loading state

  const callGetMyRecents = async () => {
    await dispatch(getMyRecents({setLoading: () => setLoading(false)}));
  };

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrowCategory}
          label={'Recently Viewed'}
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
          // padding: 10,
        },
      ]}>
      {renderHeader()}
      {loading ? (
        <ActivityIndicator />
      ) : state?.recentProducts?.length > 0 ? (
        <View
          style={{
          }}>
          <FlatList
            numColumns={2}
            data={state?.recentProducts}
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
                  item={item}
                  navigation={navigation}
                  index={index}
                />
              </View>
            )}
          />
        </View>
      ) : (
        <Text>No recently viewed items.</Text>
      )}
    </SafeAreaView>
  );
};

export default RecentlyViewedScreen;
