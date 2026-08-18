import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  Image,
  View,
} from 'react-native';
import React from 'react';
import colors from '../styles/colors';

interface HeaderProps {
  containerStyle?: ViewStyle;
  title?: string;
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  titleStyle?: TextStyle;
  notifications?: any;
}

const Header: React.FC<HeaderProps> = ({
  containerStyle,
  title,
  leftComponent,
  rightComponent,
  notifications,
  titleStyle,
}) => {
  const unseenCount = countUnseenNotifications(notifications);

  return (
    <View style={{flexDirection: 'row', ...containerStyle}}>
      {/* Left  */}
      {leftComponent}
      {/* Title  */}
      <View style={styles.titleContainer}>
        <Text style={{...titleStyle}}>{title}</Text>
      </View>
      {/* Right */}
      <View style={styles.rightContainer}>
        {rightComponent}
        {unseenCount > 0 && (
          <View style={styles.notificationIndicator}>
            <Text style={styles.notificationText}>{unseenCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const countUnseenNotifications = notifications => {
  return notifications?.filter(notification => !notification.isSeen).length;
};

const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  notificationIndicator: {
    backgroundColor: colors.mainRed,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5, // Adjust as needed
  },
  notificationText: {
    color: 'white',
    fontSize: 12,
  },
});

export default Header;
