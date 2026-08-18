import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import styles from './styles';
import {
  ButtonWithIcon,
  InputWithLabelAndIcon,
  TextButton,
} from '../../Components';
import imagePath from '../../constants/imagePath';
import strings from '../../constants/lang';
import navigationStrings from '../../constants/navigationStrings';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {createProfile} from '../../redux/actions/registerAction';
import {moderateScale, scale, verticalScale} from '../../styles/responsiveSize';
import ImageCropPicker from 'react-native-image-crop-picker';
import colors from '../../styles/colors';
import Modal from 'react-native-modal';
import uploadImageOnS3 from '../../utils/useS3Bucket';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

interface CreatingProfileProps {
  navigation: any;
  route: any;
}
const CreatingProfile: React.FC<CreatingProfileProps> = ({}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  // States
  const [openModalForImage, setOpenModalForImage] =
    React.useState<boolean>(false);
  const [firstName, setFirstName] = React.useState<string>('');
  const [lastName, setLastName] = React.useState<string>('');
  const [email, setEmail] = React.useState<string>('');
  const [emailError, setEmailError] = React.useState('');
  const [image, setImage] = React.useState(null);
  const [profileImageUrl, setProfileImageUrl] = React.useState<string>('');
  const [loading, setLoading] = React.useState<boolean>(false);
  const [isImageUploaded, setIsImageUploaded] = React.useState<boolean>(false);

  // Handlers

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
          console.log(err);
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
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleCreateProfile = async () => {
    try {
      // check if first name is entered
      if (!firstName) {
        Alert.alert('Oops...', 'Please enter your first name', [
          {
            text: 'OK',
          },
        ]);
        return;
      }
      if (!lastName) {
        Alert.alert('Oops...', 'Please enter your last name', [
          {
            text: 'OK',
          },
        ]);
        return;
      }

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

      setLoading(true);
      await dispatch(
        createProfile({
          firstName,
          lastName,
          email,
          profileImageUrl,
          setLoading: () => setLoading(false),

          navigation: () =>
            navigation.navigate(navigationStrings.PROFILE_CREATED_SUCCESSFULLY),
        }),
      );
    } catch (error) {
      console.error('Error creating profile:', error);
    }
  };

  // Render

  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrow}
        label={strings.PROFILE}
      />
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

            <TouchableOpacity
              onPress={() => setOpenModalForImage(true)}
              style={styles.editContainer}>
              <Image
                resizeMode="contain"
                source={imagePath.icEdit}
                style={styles.editIcon}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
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
          onChangeText={(value: string) => {
            validateEmail(value, setEmailError);
            setEmail(value.toLowerCase());
          }}
        />
      </View>
    );
  }

  function renderContinue() {
    return (
      <TextButton
        disabled={
          firstName === '' ||
          lastName === '' ||
          !validateEmail(email) ||
          emailError !== ''
        }
        label={strings.CONTINUE}
        buttonContainerStyle={{
          marginTop: verticalScale(40),
          height: moderateScale(50),
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
          opacity:
            firstName === '' ||
            lastName === '' ||
            email === '' ||
            !validateEmail(email)
              ? 0.5
              : 1,
        }}
        labelStyle={styles.labelStyle}
        onPress={() => handleCreateProfile()}
        loading={loading}
      />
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
  return (
    <KeyboardAwareScrollView
      style={styles.container}
      enableAutomaticScroll={true}>
      <SafeAreaView style={styles.container}>
        {renderHeader()}
        {renderProfilePicture()}
        <Text style={styles.uploadImage}>{strings.UPLOAD_IMAGE}</Text>
        {renderFields()}
        {renderContinue()}
        {openModalForImage && renderOpenModalForImage()}
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
};

export default CreatingProfile;
