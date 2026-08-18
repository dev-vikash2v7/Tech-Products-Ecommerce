import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Modal from 'react-native-modal';
import React, {FC, useEffect, useState} from 'react';
import {
  ButtonWithIcon,
  InputWithLabelAndIcon,
  TextButton,
} from '../../../Components';
import {dummyData, imagePath, strings} from '../../../constants';
import styles from './styles';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import navigationStrings from '../../../constants/navigationStrings';
import {useDispatch, useSelector} from 'react-redux';
import {
  getMyFavs,
  getUserProducts,
  updateUserData,
} from '../../../redux/actions/productAction';
import MyProductCard from '../../../Components/MyProductCard';
import FastImage from 'react-native-fast-image';
import {TextInput} from 'react-native-gesture-handler';
import ImageCropPicker from 'react-native-image-crop-picker';
import uploadImageOnS3 from '../../../utils/useS3Bucket';
import colors from '../../../styles/colors';
import {useRoute} from '@react-navigation/native';
import {getReviewsOfSeller} from '../../../redux/actions/ReviewActions';
import {Rating} from 'react-native-ratings';

interface EditProfileProps {
  navigation: any;
}

const ReviewItem = ({review}) => {
  return (
    <View style={styles.reviewItemContainer}>
      {/* Display the review content */}
      <Text style={styles.reviewText2}>{review.review}</Text>

      {/* Display the rating as stars */}
      <Rating
        type="star"
        readonly
        startingValue={parseInt(review.stars)}
        imageSize={20}
        style={styles.rating}
      />
    </View>
  );
};

const SellerProfile: FC<EditProfileProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);

  // console.log('user -->', state.userDetails);

  const route: any = useRoute();

  const {user} = route.params;

  const userId = user._id;

  // console.log('user -->', user);

  const [openModalForImage, setOpenModalForImage] =
    React.useState<boolean>(false);
  const [email, setEmail] = React.useState<string>(
    user.email ? user.email : '',
  );
  const [firstName, setFirstName] = React.useState<string>(
    state.userDetails.firstName ? state.userDetails.firstName : '',
  );
  const [lastName, setLastName] = React.useState<string>(
    state.userDetails.lastName ? state.userDetails.lastName : '',
  );
  const [emailError, setEmailError] = React.useState('');
  const [image, setImage] = React.useState(null);
  const [profileImageUrl, setProfileImageUrl] = React.useState<string>(
    user.profileImageUrl ? user.profileImageUrl : '',
  );
  const [loading, setLoading] = React.useState<boolean>(false);
  const [isImageUploaded, setIsImageUploaded] = React.useState<boolean>(false);

  const [ratings, setRatings] = useState();

  // console.log('PRODUCT ==> ', state.products[0]);

  const sellerProducts = state?.products?.filter(
    (product: any) => product.userId === userId,
  );

  console.log(sellerProducts.length);

  const getReviews = async () => {
    dispatch(getReviewsOfSeller(user._id, setRatings));
  };

  const getSellerProducts = async () => {
    dispatch(getUserProducts({userId}));
  };

  useEffect(() => {
    getReviews();
    getSellerProducts();
  }, []);

  const validateEmail = (email: string) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label="Seller Profile"
          customLabelStyle={{paddingRight: verticalScale(100)}}
        />
      </View>
    );
  }

  function renderProfilePicture() {
    return (
      <View>
        {isImageUploaded ? (
          <ActivityIndicator size="small" color={colors.mainRed} />
        ) : (
          <View style={styles.profilePictureContainer}>
            {profileImageUrl ? (
              <Image
                source={{uri: profileImageUrl}}
                style={styles.profileImage}
              />
            ) : (
              <Image source={imagePath.icBlank} style={styles.profileImage} />
            )}
          </View>
        )}
      </View>
    );
  }

  function renderFields() {
    return (
      <View>
        <InputWithLabelAndIcon
          keyboardType={'email-address'}
          marginTop={18}
          icon={imagePath.icSms}
          placeholder={strings.EMAIL}
          value={email}
          errorMsg={emailError}
          onChangeText={(value: string) => {
            validateEmail(value, setEmailError);
            setEmail(value.toLowerCase());
          }}
          edit="false"
        />
      </View>
    );
  }

  function renderReviews() {
    return (
      <View style={styles.reviewsContainer}>
        <FlatList
          data={ratings}
          renderItem={({item}) => <ReviewItem review={item} />}
          keyExtractor={item => item._id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderProfilePicture()}
      <Text style={styles.uploadImage}>
        {user.firstName} {user.lastName}
      </Text>

      {renderFields()}
      {renderReviews()}
      {sellerProducts && sellerProducts.length > 0 && (
        <View
          style={{
            // paddingHorizontal: 16,
            paddingTop: 10,
          }}>
          <Text style={styles.categoryText}>Seller Items</Text>
          <FlatList
            data={sellerProducts}
            keyExtractor={item => `${item.id}`}
            numColumns={2} // Display in two columns
            columnWrapperStyle={{
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
            contentContainerStyle={[
              styles.myFavouritesContainerStyle,
              {
                paddingBottom:
                  Platform.OS === 'ios' ? verticalScale(254) : verticalScale(200),
              },
            ]}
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
      {/* {renderContinue()} */}
    </SafeAreaView>
  );
};

export default SellerProfile;
