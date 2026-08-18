import {View, Text, StyleSheet,AppState, Alert } from 'react-native';
import 'react-native-gesture-handler';
import React, {FC , } from 'react';
import Routes from './src/Navigations/Routes';

import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';

import thunk from 'redux-thunk';
import rootReducer from './src/redux/rootReducer';
import SplashScreen from 'react-native-splash-screen';

import {persister, store} from './src/redux/store';
import {StripeProvider} from '@stripe/stripe-react-native';
import {stripe_publishableKey} from './src/utils/ApiUtils';
// import {initializeOneSignal} from './src/services/OneSignal';


const App = () => {
  React.useEffect(() => {
    SplashScreen.hide();

    // initializeOneSignal();
  }, []);


  // React.useEffect(() => {
  //   const handleAppStateChange = (nextAppState : any) => {
  //     if (nextAppState === 'inactive' || nextAppState === 'background') {
  //       store.dispatch({ type: 'set' , chatUsersId : [] });
  //     }
  //   };

  //   AppState.addEventListener('change', handleAppStateChange);
  // }, []);

  return (
    <PersistGate persistor={persister}>
      <Provider store={store}>
        <StripeProvider
          publishableKey={stripe_publishableKey}
          // urlScheme="your-url-scheme" // required for 3D Secure and bank redirects
          // merchantIdentifier="merchant.com.{{YOUR_APP_NAME}}" // required for Apple Pay
        >
          <View style={styles.container}>
            <Routes />
          </View>
        </StripeProvider>
      </Provider>
    </PersistGate>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
