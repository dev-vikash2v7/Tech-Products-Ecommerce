import {
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import styles from './styles';
import {Header} from '../../../Components';
import imagePath from '../../../constants/imagePath';
import {height, width} from '../../../styles/responsiveSize';
import {constants} from '../../../constants';
import navigationStrings from '../../../constants/navigationStrings';
import Home from '../Home/Home';
import Chats from '../Chats/Chat';
import Settings from '../Settings/Settings';
import Profile from '../Profile/Profile';
import colors from '../../../styles/colors';
import {setSelectedTab} from '../../../redux/actions/tabAction';
import {connect, useDispatch, useSelector} from 'react-redux';
import {profilePic} from '../../../constants/constants';
import {fetchNotificationsData} from '../../../redux/actions/chatActions';

interface TabButtonProps {
  onPress?: () => void;
  icon?: any;
  isFocused: boolean;
}

const TabButton: React.FC<TabButtonProps> = ({onPress, icon, isFocused}) => {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <Animated.View
        style={[
          {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}>
        <Animated.View
          style={[
            {
              flexDirection: 'row',
              width: '80%',
              height: 50,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 25,
            },
          ]}>
          <Image
            resizeMode="contain"
            source={icon}
            style={{
              width: 20,
              height: 20,
              tintColor: isFocused ? colors.mainRed : colors.borderColor,
            }}
          />
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

interface MainLayoutProps {
  navigation?: any;
  selectedTab?: any;
  setSelectedTab?: any;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  navigation,
  selectedTab,
  setSelectedTab,
}) => {
  const user: any = useSelector((state: any) => state?.auth?.userDetails);
  const flatListRef = useRef<FlatList>(null);
  const dispatch: any = useDispatch();

  const state = useSelector((state: any) => state?.auth);
  const notifications = state.notifications;

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    await dispatch(fetchNotificationsData());
  };

  React.useEffect(() => {
    setSelectedTab(navigationStrings.HOME);
  }, []);

  React.useEffect(() => {
    if (selectedTab === navigationStrings.HOME) {
      scrollFlatListToIndex(0);
    } else if (selectedTab === navigationStrings.CHATS) {
      scrollFlatListToIndex(1);
    } else if (selectedTab === navigationStrings.SETTINGS) {
      scrollFlatListToIndex(2);
    } else if (selectedTab === navigationStrings.PROFILE) {
      scrollFlatListToIndex(3);
    } else {
      scrollFlatListToIndex(0);
    }
  }, [selectedTab]);

  // Handlers

  const onPressBigRedButton = () => {
    if (user?.isVerified) {
      navigation.navigate(navigationStrings.SELL_YOUR_ITEM);
    } else {
      navigation.navigate(navigationStrings.VERIFY_YOURSELF);
    }
  };

  const scrollFlatListToIndex = (index: number) => {
    flatListRef?.current?.scrollToIndex({
      index,
      animated: false,
    });
  };

  // Render
  function renderHeader() {
    return (
      <View style={styles.headerCont}>
        <Header
          notifications={notifications}
          title={selectedTab.toUpperCase()}
          titleStyle={styles.titleStyle}
          leftComponent={
            <TouchableOpacity
              style={[
                styles.profileImage,
                {
                  borderWidth: 2,
                  borderColor: colors.mainRed,
                  borderRadius: 50,
                  padding: 0,
                },
              ]} // Add a red ring around the profile image
              onPress={() => {
                navigation.navigate(navigationStrings.EDIT_PROFILE);
              }}>
              <Image
                resizeMode="contain"
                // source={
                //   user.profileImageUrl
                //     ? {uri: user.profileImageUrl}
                //     : {uri: profilePic}
                // }
                source={imagePath.icHello}
                style={styles.profileImgStyle}
              />
            </TouchableOpacity>
          }
          rightComponent={
            <TouchableOpacity
              onPress={() =>
                navigation.navigate(navigationStrings.NOTIFICATION)
              }
              activeOpacity={0.8}
              style={styles.iconContainer}>
              <Image
                resizeMode="contain"
                source={imagePath.icLamp}
                style={styles.iconStyle}
              />
            </TouchableOpacity>
          }
        />
      </View>
    );
  }

  function renderContent() {
    return (
      <View
        style={{
          flex: 1,
        }}>
        <FlatList
          ref={flatListRef}
          horizontal
          scrollEnabled={false}
          pagingEnabled
          snapToAlignment="center"
          snapToInterval={width}
          showsHorizontalScrollIndicator={false}
          onScrollToIndexFailed={() => {
            console.log('onScrollToIndexFailed');
          }}
          data={constants.bottom_tabs}
          keyExtractor={item => `${item.id}`}
          renderItem={({item, index}) => {
            return (
              <View
                style={{
                  width: width,
                  height: height,
                }}>
                {item.label == navigationStrings.HOME && <Home />}
                {item.label == navigationStrings.CHATS && <Chats />}
                {item.label == navigationStrings.SETTINGS && <Settings />}
                {item.label == navigationStrings.PROFILE && <Profile />}
              </View>
            );
          }}
        />
      </View>
    );
  }

  function renderFooter() {
    return (
      <View style={styles.tabBarContainer}>
        {/* Tabs */}
        <View style={styles.tabBarContent}>
          <TabButton
            icon={imagePath.icHome}
            isFocused={selectedTab == navigationStrings.HOME}
            onPress={() => setSelectedTab(navigationStrings.HOME)}
          />
          <TabButton
            icon={imagePath.icChat}
            isFocused={selectedTab == navigationStrings.CHATS}
            onPress={() => setSelectedTab(navigationStrings.CHATS)}
          />
          <TouchableOpacity
            onPress={() => onPressBigRedButton()}
            activeOpacity={0.8}
            style={styles.mainRedTabIcon}>
            <Image
              resizeMode="contain"
              source={imagePath.icHello}
              style={styles.mainStyle}
            />
          </TouchableOpacity>
          <TabButton
            icon={imagePath.icUserTab}
            isFocused={selectedTab == navigationStrings.PROFILE}
            onPress={() => setSelectedTab(navigationStrings.PROFILE)}
          />
          <TabButton
            icon={imagePath.icSetting}
            isFocused={selectedTab == navigationStrings.SETTINGS}
            onPress={() => setSelectedTab(navigationStrings.SETTINGS)}
          />
        </View>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderContent()}
      {renderFooter()}
    </SafeAreaView>
  );
};

function mapStateToProps(state: any) {
  return {
    selectedTab: state.app.selectedTab,
  };
}
function mapDispatchToProps(dispatch: any) {
  return {
    setSelectedTab: (selectedTab: any) => {
      return dispatch(setSelectedTab(selectedTab));
    },
  };
}
export default connect(mapStateToProps, mapDispatchToProps)(MainLayout);
