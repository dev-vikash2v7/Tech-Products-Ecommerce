import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, PostingFields, TextButton} from '../../Components';
import {dummyData, imagePath, strings} from '../../constants';
import {moderateScale, scale, verticalScale} from '../../styles/responsiveSize';
import navigationStrings from '../../constants/navigationStrings';
import ImageCropPicker from 'react-native-image-crop-picker';
import Modal from 'react-native-modal';
import uploadImageOnS3 from '../../utils/useS3Bucket';
import colors from '../../styles/colors';
import {
  createProduct,
  getAllProducts,
  updateProduct,
} from '../../redux/actions/productAction';
import useSnackbar from '../../utils/useSnackbar';

interface SellYourItemProps {
  navigation: any;
  route: any;
}

const EditItem: React.FC<SellYourItemProps> = ({navigation, route}) => {
  const {productDetail, myListings} = route?.params;
  console.log('Product Detail', productDetail);
  const [category, setCategory] = useState(false);
  const [condition, setCondition] = useState(false);
  const [modalForSelectingPictureMode, setModalForSelectingPictureMode] =
    useState(false);
  const [value, setValue] = useState(productDetail?.category);
  const [value2, setValue2] = useState(productDetail?.condition);
  const [title, setTitle] = useState(productDetail?.title);
  const [description, setDescription] = useState(productDetail?.description);
  const [price, setPrice] = useState(productDetail?.price);
  const [isImagesUploaded, setIsImagesUploaded] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPhotos, setSelectedPhotos] = useState<any>(
    productDetail?.images,
  );
  const {showError, showSuccess} = useSnackbar();
  const MAX_PHOTOS = 6;

  // Handlers

  const takePhotoFromCamera = async () => {
    setIsImagesUploaded(true);

    try {
      const image = await ImageCropPicker.openCamera({
        width: 1024,
        height: 1024,
        cropping: true,
      });

      console.log('Image', image);

      if (image) {
        setModalForSelectingPictureMode(false);
        const filename = image.path.split('/').pop(); // Extract filename from path
        const imageUrl = await uploadImageOnS3({...image, filename}); // Pass filename as a separate property
        setSelectedPhotos((prevPhotos: any) => [
          ...prevPhotos,
          {...image, s3Url: imageUrl},
        ]);
      }

      setIsImagesUploaded(false);
    } catch (error: any) {
      if (error.code === 'E_PERMISSION_MISSING') {
        Alert.alert('Oops...', 'Please enable Camera permissions', [
          {text: 'OK'},
        ]);
      } else if (error.message !== 'User cancelled image selection') {
        console.log('Error Log...', error);
      }
    }
  };

  const choosePhotoFromLibrary = async () => {
    setIsImagesUploaded(true);

    try {
      const images = await ImageCropPicker.openPicker({
        width: 1024,
        height: 1024,
        cropping: true,
        multiple: true,
        maxFiles: MAX_PHOTOS - selectedPhotos.length,
        smartAlbums: ['Favorites', 'RecentlyAdded', 'UserLibrary'],
      });

      if (images && images.length > 0) {
        const updatedPhotos = await Promise.all(
          images.map(async image => {
            try {
              setModalForSelectingPictureMode(false);
              const imageUrl = await uploadImageOnS3(image);
              return {...image, s3Url: imageUrl};
            } catch (err) {
              console.log(err);
              return null;
            }
          }),
        );

        setSelectedPhotos((prevPhotos: any) => [
          ...prevPhotos,
          ...updatedPhotos.filter(photo => photo !== null),
        ]);

        setIsImagesUploaded(false);
      }
    } catch (error: any) {
      if (error.code === 'E_PERMISSION_MISSING') {
        Alert.alert('Oops...', 'Please enable Photo Library permissions', [
          {text: 'OK'},
        ]);
      } else if (error.message !== 'User cancelled image selection') {
        console.log('Error Log...', error);
      }
    }
  };

  const deletePhoto = (index: number) => {
    const updatedPhotos = [...selectedPhotos];
    updatedPhotos.splice(index, 1);
    setSelectedPhotos(updatedPhotos);
  };

  const handleUpdateProduct = async () => {
    try {
      setLoading(true);
      const response = await updateProduct(
        productDetail?._id,
        title,
        value,
        description,
        value2,
        selectedPhotos.map((photo: any) => photo.s3Url),
        price,
      );

      setLoading(false);
      showSuccess('Product updated successfully');
      navigation.navigate(navigationStrings.MY_LISTINGS);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  // Helpers

  function renderSelectCategory() {
    return (
      <View style={styles.dropDown}>
        <View style={styles.textAndButton}>
          <View style={styles.textContainer}>
            <Text style={styles.titleStyle}>{strings.SELECT_CATEGORY}</Text>
          </View>
          <TouchableOpacity onPress={() => setCategory(false)}>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.rightArrow}
            />
          </TouchableOpacity>
        </View>
        {dummyData.categories.map((item, index) => {
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setValue(item.name), setCategory(false);
              }}
              key={index}>
              <Text style={styles.selectedStyle}>{item.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  function renderSelectCondition() {
    return (
      <View style={styles.dropDown}>
        <View style={styles.textAndButton}>
          <View style={styles.textContainer}>
            <Text style={styles.titleStyle}>{strings.CONDITION}</Text>
          </View>
          <TouchableOpacity onPress={() => setCondition(false)}>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.rightArrow}
            />
          </TouchableOpacity>
        </View>
        {dummyData.condition.map((item, index) => {
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setValue2(item.name), setCondition(false);
              }}
              key={index}>
              <Text style={styles.selectedStyle}>{item.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  function renderModal() {
    return (
      <View>
        <Modal isVisible={modalForSelectingPictureMode}>
          <View style={styles.modalStyles}>
            <TextButton
              onPress={takePhotoFromCamera}
              buttonContainerStyle={styles.buttonTakePicture}
              label={strings.TAKE_A_PICTURE}
            />
            {/* <TextButton
              onPress={choosePhotoFromLibrary}
              buttonContainerStyle={styles.buttonGalleryPicture}
              label={strings.UPLOAD_FROM_GALLERY}
            /> */}
            <TextButton
              onPress={() => setModalForSelectingPictureMode(false)}
              buttonContainerStyle={styles.closeButton}
              label={strings.CLOSE}
              labelStyle={styles.closeLabel}
            />
          </View>
        </Modal>
      </View>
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
          label={strings.EDIT_ITEM}
        />
      </View>
    );
  }

  function renderPosting() {
    return (
      <View>
        {category ? (
          renderSelectCategory()
        ) : (
          <PostingFields
            label={strings.SELECT_CATEGORY}
            subLabel={value}
            icon={imagePath.icDownArrow}
            onPress={() => setCategory(true)}
          />
        )}
        {condition ? (
          renderSelectCondition()
        ) : (
          <PostingFields
            label={strings.CONDITION}
            subLabel={value2}
            icon={imagePath.icDownArrow}
            onPress={() => setCondition(true)}
          />
        )}
        <PostingFields
          label={strings.TITLE}
          input={true}
          subLabel=""
          value={title}
          onChangeText={(text: string) => setTitle(text)}
          placeholder={strings.ENTER_TITLE}
        />
        <PostingFields
          label={strings.ITEM_DESCRIPTION}
          subLabel=""
          input={true}
          value={description}
          onChangeText={(text: string) => setDescription(text)}
          placeholder={strings.ENTER_DESCRIPTION}
        />
        <PostingFields
          label={strings.ITEM_PRICE}
          subLabel=""
          input={true}
          value={price}
          onChangeText={(text: string) => setPrice(text)}
          placeholder={strings.ENTER_PRICE}
        />
      </View>
    );
  }

  function renderUploadPhoto() {
    return (
      <View style={styles.uploadBox}>
        <Text style={styles.uploadText}>{strings.UPLOAD_UPTO_6_PHOTOS}</Text>
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {selectedPhotos.length < MAX_PHOTOS && (
            <>
              <Image
                resizeMode="contain"
                source={imagePath.icLine}
                style={styles.lineCamera}
              />

              <TouchableOpacity
                onPress={() => setModalForSelectingPictureMode(true)}
                style={styles.cameraBox}>
                <Image
                  resizeMode="contain"
                  source={imagePath.icCamera}
                  style={styles.camera}
                />
              </TouchableOpacity>
            </>
          )}
          {isImagesUploaded && (
            <ActivityIndicator
              style={styles.activityIndicator}
              size="small"
              color={colors.mainRed}
            />
          )}

          {selectedPhotos.map((photo: any, index: number) => (
            <View key={index}>
              <Image
                source={{uri: photo?.s3Url}}
                style={[
                  styles.lineCamera,
                  {
                    marginLeft:
                      index === 0 || (index === 3 && !isImagesUploaded)
                        ? 5
                        : scale(13),
                    borderRadius: moderateScale(13),
                  },
                ]}
                resizeMode="cover"
              />
              <TouchableOpacity
                onPress={() => deletePhoto(index)}
                style={styles.deleteButton}>
                <Text style={{color: 'white'}}>X</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    );
  }

  function renderUpdateButton() {
    return (
      <TextButton
        label={strings.UPDATE}
        buttonContainerStyle={{
          marginVertical: verticalScale(20),
          height: moderateScale(50),
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
        }}
        labelStyle={styles.labelStyle}
        onPress={handleUpdateProduct}
        loading={loading}
      />
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {renderHeader()}
        {renderPosting()}
        {renderUploadPhoto()}
        {renderUpdateButton()}
        {modalForSelectingPictureMode && renderModal()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditItem;
