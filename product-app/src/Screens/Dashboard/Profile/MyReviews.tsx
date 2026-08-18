import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {FC, useEffect} from 'react';
import styles from './styles';
import {ButtonWithIcon} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import {scale, verticalScale} from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import {getMyReviews} from '../../../redux/actions/ReviewActions';
import {useDispatch, useSelector} from 'react-redux';
import {profilePic} from '../../../constants/constants';
import moment from 'moment';
import {Rating} from 'react-native-ratings';
import {heightToDp} from '../../../utils/responsive';
import ProductReviewCard from '../../../Components/ProductReviewCard';

interface MyListingsProps {
  navigation: any;
}
const MyReviews: FC<MyListingsProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state: any = useSelector(state => state?.auth);
  // Renders

  function renderStars(starCount?: any) {
    return (
      <Rating
        type="star"
        onFinishRating={(ratingValue: number) => {}}
        ratingCount={5}
        startingValue={starCount}
        imageSize={12}
        style={{paddingVertical: heightToDp(8)}}
      />
    );
  }

  useEffect(() => {
    callGetMyReviews();
  }, []);

  const callGetMyReviews = async () => {
    await dispatch(getMyReviews());
  };

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.MY_REVIEWS}
          customLabelStyle={{paddingRight: 120}}
          
        />
      </View>
    );
  }

  function renderReviews() {

    return (
      <View>
        {state?.myReviews?.length > 0 && (
          <>
            {state?.myReviews?.map((item: any, index: any) => {
              console.log('ITEM : ' , item)

              return (
                <ProductReviewCard
                  item={item}
                  starCount={ parseFloat(item.stars)}
                  index={index}
                />
              );
            })}
          </>
        )}
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.container}>
        {renderHeader()}

        {renderReviews()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyReviews;