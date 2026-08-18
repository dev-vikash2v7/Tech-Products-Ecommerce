import { Alert } from 'react-native';
import {uploadImageOnS3 , uploadVideoOnS3} from '../utils/useS3Bucket';
import ImageCropPicker, { Video } from 'react-native-image-crop-picker';

const MAX_PHOTOS = 6;


const takePhotoFromCamera = async ({
    setIsImagesUploaded ,
    setModalForSelectingPictureMode ,
    setSelectedPhotos

} : {
    setIsImagesUploaded :  React.Dispatch<React.SetStateAction<boolean>> ,
    setModalForSelectingPictureMode :  React.Dispatch<React.SetStateAction<boolean>>,
    setSelectedPhotos :  any

}) => {
    setIsImagesUploaded(true);

    try {
      const image = await ImageCropPicker.openCamera({
        width: 1024,
        height: 1024,
        cropping: true,
      });

      console.log('camera Image', image);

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





  const choosePhotoFromLibrary = async ({
    setIsImagesUploaded ,
    setModalForSelectingPictureMode ,
    setSelectedPhotos,
    selectedPhotos

}: {
    setIsImagesUploaded :  React.Dispatch<React.SetStateAction<boolean>> ,
    setModalForSelectingPictureMode :  React.Dispatch<React.SetStateAction<boolean>>,
    setSelectedPhotos :  any ,
    selectedPhotos :any

}) => {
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

      console.log('gallery Image', images);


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





  const deletePhoto = ({
    index,
    setSelectedPhotos,
    selectedPhotos
  }: {
    index: number ,
    selectedPhotos : any,
    setSelectedPhotos:any
  }) => {
    const updatedPhotos = [...selectedPhotos];
    updatedPhotos.splice(index, 1);
    setSelectedPhotos(updatedPhotos);
  };





  const selectVideoFromGallery = async (
    {
         setSelectedVideos ,
         setIsVideosUploaded
        } : {
            setSelectedVideos :  React.Dispatch<React.SetStateAction<Video[]>> ,
            setIsVideosUploaded :  React.Dispatch<React.SetStateAction<boolean>>,
        }) => {

            setIsVideosUploaded(true)

    try {
      const videos = await ImageCropPicker.openPicker({
        mediaType: 'video',
        multiple: true,
      });



    if (videos && videos.length > 0) {
        const updatedVideo = await Promise.all(
          videos.map(async video => {
            try {
              const videoUrl = await uploadVideoOnS3(video);
              return {...video, s3Url: videoUrl};
            } catch (err) {
              console.log(err);
              return null;
            }
          }),
        );

        setSelectedVideos((prevVideo: any) => [
          ...prevVideo,
          ...updatedVideo.filter(video => video !== null),
        ]);




      }
  
    } catch (error) {
      console.log('Error selecting video:', error);
    }
    setIsVideosUploaded(false);
  };

  // Function to delete selected video
  const deleteVideo = ({
    index,
    selectedVideos,
    setSelectedVideos
  } : {
    index : number,
    selectedVideos : Video[] ,
    setSelectedVideos : React.Dispatch<React.SetStateAction<Video[]>>
  }) => {
    const updatedVideos = [...selectedVideos];
    updatedVideos.splice(index, 1);
    setSelectedVideos(updatedVideos);
  };


  export {deletePhoto , takePhotoFromCamera , choosePhotoFromLibrary , deleteVideo , selectVideoFromGallery}