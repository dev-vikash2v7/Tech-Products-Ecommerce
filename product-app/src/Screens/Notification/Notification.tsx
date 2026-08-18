import {
  View,
  Text,
  SafeAreaView,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {ButtonWithIcon} from '../../Components';
import {dummyData, imagePath, strings} from '../../constants';
import {scale, verticalScale} from '../../styles/responsiveSize';
import {useDispatch, useSelector} from 'react-redux';
import {
  accessChat,
  fetchNotificationsData,
  markNotificationsAsSeen,
} from '../../redux/actions/chatActions';
import moment from 'moment';
import navigationStrings from '../../constants/navigationStrings';
import {socket} from '../../services/store/SocketIO';

interface NotificationProps {
  navigation: any;
  route: any;
}

const Notification: React.FC<NotificationProps> = ({navigation}) => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const notifications = state.notifications;

  const currentUserID = state.userDetails._id; // Replace with actual path to current user's ID

  console.log(notifications);

  useEffect(() => {
    fetchNotifications();
    markNotifications();
  }, []);

  const fetchNotifications = async () => {
    await dispatch(fetchNotificationsData());
  };

  const markNotifications = async () => {
    await dispatch(markNotificationsAsSeen());
  };

  const timeAgo = date => {
    return moment(date).fromNow();
  };

  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={strings.NOTIFICATION}
        customLabelStyle={{paddingRight: scale(120)}}
      />
    );
  }

  function renderNotification() {
    return (
      <FlatList
        data={notifications}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <TouchableOpacity
            style={[
              styles.notificationContainer,
              {
                marginTop: index == 0 ? verticalScale(28) : verticalScale(5),
                borderBottomWidth: notifications?.length - 1 == index ? 0 : 0.8,
              },
            ]}
            onPress={async () => {
              if (item.product) {
                const productDetail = item.product;

                if (productDetail) {
                  await dispatch(
                    accessChat({
                      productId: productDetail?._id,
                      userId: productDetail?.userId,
                      callSocket: async (id: any) => {
                        console.log('connect user');
                        await socket.emit('join chat', id);

                        navigation.navigate(
                          navigationStrings.MESSAGE_PLAYGROUND,
                          {
                            item: productDetail,
                            key: 'productDetail',
                          },
                        );
                      },
                    }),
                  );
                }
              }
            }}>
            {/* profile image */}
            <View style={styles.imageContainer}>
              {item?.sender?.profileImageUrl ? (
                <Image
                  resizeMode="contain"
                  source={{uri: item?.sender?.profileImageUrl}}
                  style={styles.imgStyle}
                />
              ) : (
                <Image source={imagePath.icBlank} style={styles.profileImage} />
              )}
            </View>

            {/* notification text */}
            <View style={styles.notificationTextContainer}>
              <Text style={styles.nameOfUser}>
                {item?.sender?.firstName}{' '}
                <Text style={styles.styleOfNotification}>{item?.message}</Text>
              </Text>
              <Text style={styles.timeStyle}>{timeAgo(item.createdAt)}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderNotification()}
    </SafeAreaView>
  );
};

export default Notification;
