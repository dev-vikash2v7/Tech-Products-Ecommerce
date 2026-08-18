import {View, Text} from 'react-native';
import React, {FC} from 'react';
import WebView from 'react-native-webview';
import navigationStrings from '../../constants/navigationStrings';

interface StripeWebViewProps {
  route: any;
  navigation: any;
}
const StripeWebView: FC<StripeWebViewProps> = ({route, navigation}) => {
  const {stripeLink} = route.params;
  return (
    <View style={{flex: 1}}>
      <WebView
        onNavigationStateChange={e => {
          if (e.url == 'https://techout.app/') {
            navigation.pop(2);
          }
        }}
        source={{uri: stripeLink}}
        style={{flex: 1}}
      />
    </View>
  );
};

export default StripeWebView;
