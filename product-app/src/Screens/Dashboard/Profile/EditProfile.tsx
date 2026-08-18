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
import {getMyFavs, updateUserData} from '../../../redux/actions/productAction';
import MyProductCard from '../../../Components/MyProductCard';
import FastImage from 'react-native-fast-image';
import {TextInput} from 'react-native-gesture-handler';
import ImageCropPicker from 'react-native-image-crop-picker';
import colors from '../../../styles/colors';
import { uploadImageOnS3 } from '../../../utils/useS3Bucket';

interface EditProfileProps {
  navigation: any;
}

const EditProfile: FC<EditProfileProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);


  const [openModalForImage, setOpenModalForImage] =
    React.useState<boolean>(false);

  const [email, setEmail] = React.useState<string>(
    state.userDetails.email ? state.userDetails.email : '',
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
    state.userDetails.profileImageUrl ? state.userDetails.profileImageUrl : '',
  );
  const [loading, setLoading] = React.useState<boolean>(false);
  const [isImageUploaded, setIsImageUploaded] = React.useState<boolean>(false);

  const handleUpdateProfile = async () => {


    try {
      // check if email is valid
      if (!validateEmail(email)) {
        Alert.alert('Oops...', 'Please enter your email', [
          {
            text: 'OK',
          },
        ]);
        setEmailError('Please enter a valid email');
        return;
      }

      console.log('profileimgurl ' ,profileImageUrl )

      setLoading(true);
      await dispatch(
        updateUserData({
          firstName: firstName,
          lastName: lastName,
          email: email,
          profileImageUrl: profileImageUrl,
          setLoading: () => setLoading(false),
          navigation: () => navigation.goBack(),
        }),
      );
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  

  const takePhotoFromCamera = () => {
    ImageCropPicker.openCamera({
      width: 1200,
      height: 780,
      cropping: true,
    }).then(async (image: any) => {
      try {
        const imageUri = Platform.OS === 'ios' ? image.sourceURL : image.path;
        setImage(imageUri);
        setOpenModalForImage(false);
        const imageUrl: any = await uploadImageOnS3(image);
        setProfileImageUrl(imageUrl);
      } catch (e) {
        console.log(e);
      }
    });
  };

  const choosePhotoFromLibrary = () => {
    setIsImageUploaded(true);
    ImageCropPicker.openPicker({
      width: 1024,
      height: 1024,
      cropping: true,
      multiple: false,
      smartAlbums: ['Favorites', 'RecentlyAdded', 'UserLibrary'],
    })
      .then(async image => {
        try {
          setOpenModalForImage(false);
          const imageUrl: any = await uploadImageOnS3(image);
          setProfileImageUrl(imageUrl);
          setIsImageUploaded(false);
        } catch (err) {
          console.log('ERR -> ', err);
        }
      })
      .catch(async error => {
        var errorString = 'Error: User cancelled image selection';
        var errorString1 = 'Error: Required permission missing';
        if (error == errorString) {
        } else if (error == errorString1) {
          Alert.alert('Oops...', 'Please enable Photo Library permissions', [
            {
              text: 'OK',
            },
          ]);
        } else {
          console.log('Error Log...', error);
        }
      });
  };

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
          label={strings.EDIT_PROFILE}
          customLabelStyle={{paddingRight: verticalScale(120)}}
        />
      </View>
    );
  }

  function renderOpenModalForImage() {
    return (
      <View>
        <Modal isVisible={openModalForImage}>
          <View style={styles.modalStyles}>
            <TextButton
              onPress={takePhotoFromCamera}
              buttonContainerStyle={styles.buttonTakePicture}
              label={strings.TAKE_A_PICTURE}
            />
            <TextButton
              onPress={choosePhotoFromLibrary}
              buttonContainerStyle={styles.buttonGalleryPicture}
              label={strings.UPLOAD_FROM_GALLERY}
            />
            <TextButton
              onPress={() => setOpenModalForImage(false)}
              buttonContainerStyle={styles.closeButton}
              label={strings.CLOSE}
              labelStyle={styles.closeLabel}
            />
          </View>
        </Modal>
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

            {/* <TouchableOpacity
              onPress={() => setOpenModalForImage(true)}
              // style={styles.editContainer}
            >
              <Image
                resizeMode="contain"
                source={imagePath.icEdit}
                style={styles.editIcon}
              />
            </TouchableOpacity> */}
          </View>
        )}
      </View>
    );
  }

  function renderContinue() {
    return (
      <TextButton
        // disabled={
        //   !validateEmail(email) ||
        //   emailError !== ''
        // }
        label={strings.SAVE}
        buttonContainerStyle={{
          marginTop: verticalScale(40),
          padding: 15,
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
          opacity: email === '' || !validateEmail(email) ? 0.5 : 1,
        }}
        labelStyle={{
          fontSize: textScale(19),
          fontWeight: '700',
          fontFamily: 'Roboto-Regular',
          color: colors.white,
        }}
        onPress={() => handleUpdateProfile()}
        loading={loading}
      />
    );
  }

  function renderFields() {
    return (
      <View>
        <InputWithLabelAndIcon
          marginTop={32}
          icon={imagePath.icUser}
          placeholder={strings.FIRST_NAME}
          value={firstName}
          onChangeText={(value: string) => setFirstName(value)}
        />
        <InputWithLabelAndIcon
          marginTop={18}
          icon={imagePath.icUser}
          placeholder={strings.LAST_NAME}
          value={lastName}
          onChangeText={(value: string) => setLastName(value)}
        />
        <InputWithLabelAndIcon
          keyboardType={'email-address'}
          marginTop={18}
          icon={imagePath.icSms}
          placeholder={strings.EMAIL}
          value={email}
          errorMsg={emailError}
          edit="false"
          onChangeText={(value: string) => {
            validateEmail(value, setEmailError);
            setEmail(value.toLowerCase());
          }}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderProfilePicture()}
      {/* <Text style={styles.uploadImage}>{strings.UPLOAD_IMAGE}</Text> */}

      <TouchableOpacity
        onPress={() => setOpenModalForImage(true)}
        style={{
          marginTop: verticalScale(40),
          padding: 15,
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
        }}>
        <Text
          style={{
            fontSize: textScale(16), // Assuming you want to keep the text style similar to the save button
            fontWeight: '500',
            fontFamily: 'Roboto-Regular',
            color: colors.white,
            textAlign: 'center', // Center the text inside the button
          }}>
          {strings.UPLOAD_IMAGE}
        </Text>
      </TouchableOpacity>

      {openModalForImage && renderOpenModalForImage()}
      {renderFields()}
      {renderContinue()}
    </SafeAreaView>
  );
};

export default EditProfile;
