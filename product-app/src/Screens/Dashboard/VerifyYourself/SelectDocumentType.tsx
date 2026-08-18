import {View, Text, SafeAreaView, Image, TouchableOpacity} from 'react-native';
import React, {FC, useState} from 'react';
import {styles} from './styles';
import {constants, imagePath, strings} from '../../../constants';
import {
  ButtonWithIcon,
  InputWithLabelAndIcon,
  TextButton,
} from '../../../Components';
import navigationStrings from '../../../constants/navigationStrings';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../../styles/responsiveSize';
import ImageCropPicker from 'react-native-image-crop-picker';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import {baseURL} from '../../../utils/ApiUtils';
import {
  getSessionId,
  setIsVerified,
} from '../../../redux/actions/verificationAction';
import RNFS from 'react-native-fs';
import Modal from 'react-native-modal';
import useSnackbar from '../../../utils/useSnackbar';

interface SelectDocumentTypeProps {
  navigation: any;
  auth: any;
}

const SelectDocumentType: FC<SelectDocumentTypeProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state: any = useSelector(
    (state: SelectDocumentTypeProps) => state?.auth,
  );

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [uniqueId, setUniqueId] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [image, setImage] = useState('');
  const [base64Image, setBase64Image] = useState('');
  const [changeView, setChangeView] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [loadingBtn, setLoadingBtn] = useState(false);

  const {showSuccess, showError} = useSnackbar();

  // Handler

  const handleImagePick = async () => {
    try {
      const result: any = await ImageCropPicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });

      showSuccess(strings.DOCUMENT_UPLOADED);

      if (!result.cancelled) {
        setImage(result.path);
      }
      convertImageToBase64(result.path);
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

  const convertImageToBase64 = async (imagePath: string) => {
    try {
      const base64String = await RNFS.readFile(imagePath, 'base64');
      setBase64Image(`data:image/jpeg;base64,${base64String}`);
    } catch (error) {
      console.error('Error converting image to Base64:', error);
    }
  };

  const handleUpload = async () => {
    try {
      setLoadingBtn(true);
      if (!image) {
        console.error('No image selected.');
        return;
      }
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state?.access_token}`,
        'Content-Type': 'application/json',
      };

      const formData = new FormData();
      formData.append('base64Image', base64Image);

      let bodyContent = JSON.stringify({
        base64Image: base64Image,
      });

      let reqOptions = {
        url: `${baseURL}/veriff/send-media`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      if (response.data.data.status === 'success') {
        console.log('Image uploaded successfully:', response.data.data);
        setModalVisible(false);
        setLoadingBtn(false);
        dispatch(setIsVerified());
        navigation.navigate(navigationStrings.MAIN_LAYOUT);
      } else {
        setLoadingBtn(false);
        console.error('Image upload failed:', response.data.data);
      }
    } catch (error) {
      setLoadingBtn(false);

      console.error('Error uploading image:', error);
    }
  };

  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.VERIFY_YOURSELF}
          customLabelStyle={styles.verifyYourself}
        />
      </View>
    );
  }

  function renderVerificationFields() {
    return (
      <View style={styles.fieldsContainer}>
        <InputWithLabelAndIcon
          icon={imagePath.icName}
          value={firstName}
          onChangeText={(text: string) => setFirstName(text)}
          placeholder={strings.FIRST_NAME}
        />
        <InputWithLabelAndIcon
          icon={imagePath.icName}
          value={lastName}
          onChangeText={(text: string) => setLastName(text)}
          placeholder={strings.LAST_NAME}
        />
        <InputWithLabelAndIcon
          icon={imagePath.icUnique}
          value={uniqueId}
          onChangeText={(text: string) => setUniqueId(text)}
          placeholder={strings.ID}
        />
      </View>
    );
  }

  function renderDropdownTypes() {
    return (
      <>
        {changeView ? (
          <View style={styles.dropDown2}>
            <View style={styles.openDropdownHeader}>
              <Text style={styles.selectDocumentType}>
                {strings.SELECT_DOCUMENT_TYPE}
              </Text>
              <TouchableOpacity onPress={() => setChangeView(false)}>
                <Image
                  resizeMode="contain"
                  source={imagePath.icForwardCap}
                  style={styles.downArrow}
                />
              </TouchableOpacity>
            </View>

            {constants.document_type.map((item, index) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    setDocumentType(item.label), setChangeView(false);
                  }}>
                  <Text
                    style={[
                      styles.documentType,
                      {
                        paddingVertical:
                          index === 0 ? verticalScale(10) : verticalScale(5),
                      },
                    ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View style={styles.dropDown}>
            {documentType ? (
              <Text style={styles.selectDocumentType}>{documentType}</Text>
            ) : (
              <Text style={styles.selectDocumentType}>
                {strings.SELECT_DOCUMENT_TYPE}
              </Text>
            )}

            <TouchableOpacity onPress={() => setChangeView(true)}>
              <Image
                resizeMode="contain"
                source={imagePath.icDownArrow}
                style={styles.downArrow}
              />
            </TouchableOpacity>
          </View>
        )}
      </>
    );
  }

  function renderModal() {
    return (
      <Modal
        onBackdropPress={() => setModalVisible(false)}
        isVisible={modalVisible}>
        <View style={styles.modalStyle}>
          {renderDropdownTypes()}
          {renderUploadDocuments()}
        </View>
      </Modal>
    );
  }

  function renderUploadDocuments() {
    return (
      <>
        <View style={styles.uploadDocumentContainer}>
          <Text style={styles.selectDocumentType}>
            {strings.UPLOAD_DOCUMENT}
          </Text>

          <TouchableOpacity onPress={() => handleImagePick()}>
            <Image
              resizeMode="contain"
              source={imagePath.icUploadDocument}
              style={styles.uploadDocumentImage}
            />
          </TouchableOpacity>
        </View>
        {image && renderDocumentImage()}

        <TextButton
          disabled={
            firstName !== '' && lastName !== '' && uniqueId !== ''
              ? false
              : true
          }
          loading={loadingBtn}
          buttonContainerStyle={styles.buttonContainerStyle}
          labelStyle={styles.labelStyle}
          label={strings.VERIFY}
          onPress={() => {
            handleUpload();
          }}
        />
      </>
    );
  }

  function renderDocumentImage() {
    return (
      <View style={styles.documentImageContainer}>
        <Image
          resizeMode="contain"
          source={{uri: image}}
          style={styles.documentImage}
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {/* {renderModal()} */}
      {renderHeader()}
      {renderVerificationFields()}
      <TextButton
        disabled={
          firstName !== '' && lastName !== '' && uniqueId !== '' ? false : true
        }
        loading={loadingBtn}
        buttonContainerStyle={{
          marginTop: verticalScale(20),
          marginBottom: verticalScale(10),
          height: moderateScale(50),
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          opacity:
            firstName !== '' && lastName !== '' && uniqueId !== '' ? 1 : 0.5,
        }}
        labelStyle={styles.verifyBtnText}
        label={strings.VERIFY}
        onPress={async () => {
          setLoadingBtn(true);
          dispatch(
            getSessionId({
              firstName: firstName,
              lastName: lastName,
              _id: uniqueId,
            }),
          );
          setLoadingBtn(false);
          // setModalVisible(true);
        }}
      />
    </SafeAreaView>
  );
};

export default SelectDocumentType;
