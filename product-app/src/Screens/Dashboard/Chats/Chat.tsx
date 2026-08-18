import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {imagePath, strings} from '../../../constants';
import navigationStrings from '../../../constants/navigationStrings';
import {useNavigation} from '@react-navigation/native';
import {verticalScale} from '../../../styles/responsiveSize';
import {useDispatch, useSelector} from 'react-redux';
import {accessChat, fetchChats} from '../../../redux/actions/chatActions';
import moment from 'moment';
import {profilePic} from '../../../constants/constants';
import {socket} from '../../../services/store/SocketIO';
import colors from '../../../styles/colors';

const Chats: React.FC = () => {
  const dispatch: any = useDispatch();
  const state = useSelector((state: any) => state?.auth);
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    callFetchChats();
  }, []);

  const handleRefresh = async () => {
    await callFetchChats();
  };

  const callFetchChats = async () => {
    setLoading(true);
    setRefreshing(true);

    await dispatch(
      fetchChats({
        setLoading: () => {
          setLoading(false);
          setRefreshing(false);
        },
      }),
    );
  };

  const ChatItemSeparator = () => (
    <View
      style={{
        height: 1, // Adjust the height for a thinner or thicker line
        backgroundColor: '#E0E0E0', // A light gray color for a faint line
        width: '100%', // Ensure the line spans the full width
        marginTop: 15,
      }}
    />
  );

  // Helpers
  function renderChatsDetails(item: any, index: number) {
    if (item?.users[0]?.firstName && item?.users[1]?.firstName) {
      return (
        <TouchableOpacity
          onPress={() => {
            dispatch(
              accessChat({
                productId: item?.product?._id,
                userId:
                  item?.users[0]?._id == state?.userDetails?._id
                    ? item?.users[1]?._id
                    : item?.users[0]?._id,
                callSocket: async (id: any) => {
                  await console.log('connect user');
                  socket.emit('join chat', id);

                  navigation.navigate(navigationStrings.MESSAGE_PLAYGROUND, {
                    item,
                  });
                },
              }),
            );
          }}
          activeOpacity={0.8}
          style={styles.userListContainer}>
          {/* Profile Image */}
          <View style={styles.profileImageWrapper}>
            <Image
              resizeMode="contain"
              source={{
                uri:
                  item?.users[0]?._id == state?.userDetails?._id
                    ? item?.users[1]?.profileImageUrl
                      ? item?.users[1]?.profileImageUrl
                      : profilePic
                    : item?.users[0]?.profileImageUrl
                    ? item?.users[0]?.profileImageUrl
                    : profilePic,
              }}
              style={styles.profileImageStyle}
            />
          </View>
          {/* Name and Last Message */}
          <View style={styles.nameLast}>
            <Text style={[styles.nameStyle, {}]}>
              {item?.users[0]?._id == state?.userDetails?._id
                ? item?.users[1]?.firstName
                : item?.users[0]?.firstName}
            </Text>
            <Text
              style={[
                styles.nameStyle,
                {
                  fontSize: 10,
                  marginTop: 0,
                  paddingTop: 0,
                },
              ]}>
              {item?.product?.title}
            </Text>
            <Text
              style={styles.lastMessage}
              numberOfLines={2}
              ellipsizeMode="tail">
              {item.latestMessage?.content}
            </Text>
          </View>

          {/* Time any uncount */}
          <View style={styles.timeUncount}>
            {/* <Text style={styles.timeStyle}>
              {moment(item.latestMessage?.createdAt).format('DD/MM/YY')}
            </Text> */}

            {item.unreadCount > 0 && (
              <View style={styles.unreadCountContainer}>
                <Text style={styles.unreadCountText2}>{item.unreadCount}</Text>
              </View>
            )}
            {/* <View style={styles.uncountContainer}>
            <Text style={styles.unreadCountText}>{item.unreadCount}</Text>
          </View> */}
          </View>
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  }
  // Render

  function renderSearchBar() {
    return (
      <View style={styles.searchContainer}>
        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          {/* searchIcon */}
          <View style={styles.searchIcon}>
            <Image
              resizeMode="contain"
              source={imagePath.icSearch}
              style={styles.searchStyle}
            />
          </View>
          {/* Search Text */}
          <View style={styles.searchTextContainer}>
            <TextInput
              style={styles.textInputSearch}
              placeholder={strings.SEARCH}
              value={searchTerm}
              onChangeText={text => setSearchTerm(text)}
              placeholderTextColor={colors.placeHolderTextColor}
            />
          </View>
        </View>
      </View>
    );
  }

  function renderUserChatsList() {
    const filteredChats = state?.chatsRooms.filter((chat: any) => {
      // Convert search term to lower case for case-insensitive comparison
      const lowerCaseSearchTerm = searchTerm.toLowerCase();

      // Check if chatName, latestMessage content, or product title includes the search term
      const nameOrMessageOrProductMatch =
        chat.chatName.toLowerCase().includes(lowerCaseSearchTerm) ||
        (chat.latestMessage?.content &&
          chat.latestMessage.content
            .toLowerCase()
            .includes(lowerCaseSearchTerm)) ||
        (chat.product?.title &&
          chat.product.title.toLowerCase().includes(lowerCaseSearchTerm));

      // Check if any user's firstName or lastName includes the search term
      const userNameMatch = chat.users.some(
        (user: any) =>
          (user.firstName &&
            user.firstName.toLowerCase().includes(lowerCaseSearchTerm)) ||
          (user.lastName &&
            user.lastName.toLowerCase().includes(lowerCaseSearchTerm)),
      );

      // Return true if either condition is met
      return nameOrMessageOrProductMatch || userNameMatch;
    });

    return (
      <View style={{flex: 1}}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            contentContainerStyle={{
              paddingBottom:
                Platform.OS === 'ios' ? verticalScale(254) : verticalScale(180),
            }}
            data={filteredChats}
            keyExtractor={item => `${item.id}`}
            renderItem={({item, index}) => renderChatsDetails(item, index)}
            ItemSeparatorComponent={ChatItemSeparator} // Add this line
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
              />
            }
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderSearchBar()}
      <Text style={styles.messagesText}>{strings.MESSAGES}</Text>
      {renderUserChatsList()}
    </View>
  );
};

export default Chats;
