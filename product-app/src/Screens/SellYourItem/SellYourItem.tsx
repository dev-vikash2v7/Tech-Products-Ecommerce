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
  KeyboardAvoidingView,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, PostingFields, TextButton} from '../../Components';
import {dummyData, imagePath, strings} from '../../constants';
import {moderateScale, scale, verticalScale} from '../../styles/responsiveSize';
import navigationStrings from '../../constants/navigationStrings';
import ImageCropPicker, { Video } from 'react-native-image-crop-picker';
import Modal from 'react-native-modal';
import UploadVideos from './RenderUploadVideos';
import colors from '../../styles/colors';
import {
  createProduct,
  getAllProducts,
  getMyProducts,
} from '../../redux/actions/productAction';
import useSnackbar from '../../utils/useSnackbar';
import {useDispatch} from 'react-redux';
import { choosePhotoFromLibrary, deletePhoto, takePhotoFromCamera } from '../../utils/uploadMedia';


interface SellYourItemProps {
  navigation: any;
}

const SellYourItem: React.FC<SellYourItemProps> = ({navigation}) => {
  const dispatch = useDispatch();
  const [category, setCategory] = useState(false);
  const [condition, setCondition] = useState(false);
  const [value, setValue] = useState('Phones');
  const [value2, setValue2] = useState('Brand New');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState<boolean>(false);
  
  const [selectedPhotos, setSelectedPhotos] = useState<any>([]);
  const [isImagesUploaded, setIsImagesUploaded] = useState<boolean>(false);
  const [modalForSelectingPictureMode, setModalForSelectingPictureMode] =useState(false);


  const [selectedVideos, setSelectedVideos] = useState<Video[]>([]); // Array to hold selected videos
  const [isVideosUploaded, setIsVideosUploaded] = useState(false); // State to indicate if videos are being uploaded
  
  const {showError, showSuccess} = useSnackbar();
const MAX_PHOTOS = 6;
  


  // Handlers

  // const takePhotoFromCamera = async () => {
  //   setIsImagesUploaded(true);

  //   try {
  //     const image = await ImageCropPicker.openCamera({
  //       width: 1024,
  //       height: 1024,
  //       cropping: true,
  //     });

  //     console.log('Image', image);

  //     if (image) {
  //       setModalForSelectingPictureMode(false);
  //       const filename = image.path.split('/').pop(); // Extract filename from path
  //       const imageUrl = await uploadImageOnS3({...image, filename}); // Pass filename as a separate property
  //       if (imageUrl === undefined || imageUrl === 'null') return null;
  //       setSelectedPhotos((prevPhotos: any) => [
  //         ...prevPhotos,
  //         {...image, s3Url: imageUrl},
  //       ]);
  //     }

  //     setIsImagesUploaded(false);
  //   } catch (error: any) {
  //     if (error.code === 'E_PERMISSION_MISSING') {
  //       Alert.alert('Oops...', 'Please enable Camera permissions', [
  //         {text: 'OK'},
  //       ]);
  //     } else if (error.message !== 'User cancelled image selection') {
  //       console.log('Error Log...', error);
  //     }
  //   }
  // };

  // const choosePhotoFromLibrary = async () => {
  //   setIsImagesUploaded(true);

  //   try {
  //     const images = await ImageCropPicker.openPicker({
  //       width: 1024,
  //       height: 1024,
  //       cropping: true,
  //       multiple: true,
  //       maxFiles: MAX_PHOTOS - selectedPhotos.length,
  //       smartAlbums: ['Favorites', 'RecentlyAdded', 'UserLibrary'],
  //     });

  //     if (images && images.length > 0) {
  //       const updatedPhotos = await Promise.all(
  //         images.map(async image => {
  //           try {
  //             setModalForSelectingPictureMode(false);
  //             const imageUrl = await uploadImageOnS3(image);
  //             if (imageUrl === undefined || imageUrl === 'null') return null;
  //             return {...image, s3Url: imageUrl};
  //           } catch (err) {
  //             console.log(err);
  //             return null;
  //           }
  //         }),
  //       );

  //       setSelectedPhotos((prevPhotos: any) => [
  //         ...prevPhotos,
  //         ...updatedPhotos.filter(photo => photo !== null),
  //       ]);

  //       setIsImagesUploaded(false);
  //     }
  //   } catch (error: any) {
  //     if (error.code === 'E_PERMISSION_MISSING') {
  //       Alert.alert('Oops...', 'Please enable Photo Library permissions', [
  //         {text: 'OK'},
  //       ]);
  //     } else if (error.message !== 'User cancelled image selection') {
  //       console.log('Error Log...', error);
  //     }
  //   }
  // };

  // const deletePhoto = (index: number) => {
  //   const updatedPhotos = [...selectedPhotos];
  //   updatedPhotos.splice(index, 1);
  //   setSelectedPhotos(updatedPhotos);
  // };
  

  const gettingAllProducts = async () => {
    setLoading(true);
    await dispatch(
      getMyProducts({
        setLoading: () => setLoading(false),
      }),
    );
  };

  const handleCreateProduct = async () => {
    try {
      setLoading(true);
      const numberPattern = /^-?\d+(\.\d+)?$/;

      // checkk if price only has number
      if (!numberPattern.test(price.toString())) {
        Alert.alert('Price can only be a number');
        setLoading(false);

        return;
      }

      const response = await createProduct(
        title,
        value,
        description,
        value2,
        selectedPhotos.map((photo: any) => photo.s3Url),
        price.toString(),
      );

      gettingAllProducts();

      setLoading(false);
      showSuccess('Product created successfully');
      setTitle('');
      setDescription('');
      setPrice(0);
      setSelectedPhotos([]);
      navigation.navigate(navigationStrings.MY_LISTINGS);
    } catch (error) {
      console.error('Error creating product:', error);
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
        <TouchableOpacity onPress={() => setCondition(false)}>
          <View style={styles.textAndButton}>
            <View style={styles.textContainer}>
              <Text style={styles.titleStyle}>{strings.CONDITION}</Text>
            </View>
            <Image
              resizeMode="contain"
              source={imagePath.icForwardCap}
              style={styles.rightArrow}
            />
          </View>
        </TouchableOpacity>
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
              onPress={()=> takePhotoFromCamera({
                setIsImagesUploaded ,
                setModalForSelectingPictureMode ,
                setSelectedPhotos})
              }
              buttonContainerStyle={styles.buttonTakePicture}
              label={strings.TAKE_A_PICTURE}
            />
            <TextButton
              onPress={()=>choosePhotoFromLibrary({
                setIsImagesUploaded ,
                setModalForSelectingPictureMode ,
                setSelectedPhotos,
                selectedPhotos
            
            })}
              buttonContainerStyle={styles.buttonGalleryPicture}
              label={strings.UPLOAD_FROM_GALLERY}
            />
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
          label={strings.SELL_YOUR_ITEM}
          customLabelStyle={{paddingRight: scale(100)}}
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
          // stylesOfInput={{fontWeight: '400'}}
        />
        <PostingFields
          label={strings.ITEM_PRICE}
          keyboardType={'number-pad'}
          subLabel=""
          input={true}
          value={price}
          onChangeText={(text: number) => setPrice(parseFloat(text))}
          placeholder={strings.ENTER_PRICE}
        />
      </View>
    );
  }







  






  function renderUploadVideos() {
    return (
      <View style={styles.uploadBox}>
        <Text style={styles.uploadText}>{'Upload Multiple Videos'}</Text>
        {/* <View style={{flexDirection: 'row', flexWrap: 'wrap'}}> */}

          <UploadVideos 
          selectedVideos={selectedVideos} 
          setIsVideosUploaded={setIsVideosUploaded} 
          isVideosUploaded={isVideosUploaded} 
          setSelectedVideos={setSelectedVideos}/>
        {/* </View> */}
        </View>
    )
  }


  function renderUploadPhoto() {
    return (
      <View style={styles.uploadBox}>
        <Text style={styles.uploadText}>{'Upload Up to 6 Photos'}</Text>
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
                source={{uri: photo.s3Url}}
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
                onPress={() => deletePhoto({
                  index,
                  setSelectedPhotos,
                  selectedPhotos
                })}
                style={styles.deleteButton}>
                <Text style={{color: 'white'}}>X</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    );
  }







  function renderPostNowButton() {
    return (
      <TextButton
        disabled={
          title === '' ||
          description === '' ||
          price === 0 ||
          selectedPhotos.length === 0 ||
          value === '' ||
          value2 === ''
        }
        label={strings.POST_NOW}
        buttonContainerStyle={{
          marginVertical: verticalScale(20),
          height: moderateScale(50),
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
          opacity:
            title === '' ||
            description === '' ||
            price === 0 ||
            selectedPhotos.length === 0 ||
            value === '' ||
            value2 === ''
              ? 0.5
              : 1,
        }}
        labelStyle={styles.labelStyle}
        onPress={handleCreateProduct}
        loading={loading}
      />
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -500} // You may need to adjust this value based on your UI layout
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.container}>
          {renderHeader()}
          {renderPosting()}
          {renderUploadPhoto()}
          {renderUploadVideos()}
          {renderPostNowButton()}
          {modalForSelectingPictureMode && renderModal()}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SellYourItem;
