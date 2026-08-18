import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ActivityIndicator, StyleSheet } from 'react-native';
import ImagePicker, {  Video } from 'react-native-image-crop-picker';
import { Icon } from 'react-native-paper';
import { deleteVideo, selectVideoFromGallery } from '../../utils/uploadMedia';
import { moderateScale, scale, verticalScale } from '../../styles/responsiveSize';

const MAX_VIDEOS = 16; // Maximum number of videos allowed to upload

interface Prop{
  selectedVideos : Video[], 
  setSelectedVideos : React.Dispatch<React.SetStateAction<Video[]>>  ,
  setIsVideosUploaded : React.Dispatch<React.SetStateAction<boolean>>  ,
   isVideosUploaded : boolean,

}
const UploadVideo = ({
  selectedVideos, 
  setSelectedVideos  , 
  isVideosUploaded ,
  setIsVideosUploaded
} : Prop) => {

 

  return (
 
      <View style={styles.videoContainer}>
        {selectedVideos.length < MAX_VIDEOS && (
          <TouchableOpacity onPress={()=> selectVideoFromGallery({
               setSelectedVideos ,
            setIsVideosUploaded
            })} style={styles.cameraButton}>
            
            <Icon source={'video' } size={35}/>
          </TouchableOpacity>
        )}
        {isVideosUploaded && (
          <ActivityIndicator
            style={styles.activityIndicator}
            size="small"
            color="#ff0000"
          />
        )}
        {selectedVideos.map((video, index) => (
          <View key={index} style={styles.selectedVideoContainer}>
             <Image
              source={{ uri: video.path }}
              style={[
                styles.videoThumbnail,
                {
                  marginLeft:
                    index === 0 || (index === 3 && !isVideosUploaded)
                      ? 5
                      : scale(13),
                  borderRadius: moderateScale(13),
                },
              ]}
              resizeMode="cover"
            />
            {/* <Text style={styles.videoFileName}>{video.filename}</Text> */}
            <TouchableOpacity onPress={() => deleteVideo( 
               {
              index,
    selectedVideos,
    setSelectedVideos
            } )
            } style={styles.deleteButton}>
              <Text style={styles.deleteButtonText}>X</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

  );
};

const styles = StyleSheet.create({
  
  uploadText: {
    fontSize: 18,
    marginBottom: 10,
  },
  videoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop : 10,
  },
  cameraButton: {
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 5,
  },
 
  activityIndicator: {
    marginHorizontal: 10,
  },
  selectedVideoContainer: {
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: '#eee',
    padding: 5,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoFileName: {
    flex: 1,
  },
  deleteButton: {
    marginLeft: 10,
    backgroundColor: 'red',
    padding: 5,
    borderRadius: 5,
    width:25 ,
    height:25 ,
    justifyContent:'center',
    alignContent:'center',
    
  },
  deleteButtonText: {
    color: 'white',
    alignContent:'center',
    textAlign:'center'
  },
  videoThumbnail: {
   
    width: moderateScale(68),
    height: moderateScale(68),
    marginTop: verticalScale(15),
  },
  
});

export default UploadVideo;
