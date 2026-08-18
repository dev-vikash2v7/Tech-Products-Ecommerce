import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import React, {FC} from 'react';
import styles from './styles';
import {ButtonWithIcon, LineDivider, ProductCard} from '../../../Components';
import {constants, imagePath, strings} from '../../../constants';
import {verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import WebView from 'react-native-webview';

interface TermsOfUseProps {
  navigation: any;
}
const TermsOfUse: FC<TermsOfUseProps> = ({navigation}) => {
  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={'Terms & Conditions'}
        />
      </View>
    );
  }

  function renderContactPortal() {
    return (
      <View style={styles.helpPortal}>
        <WebView
          source={{uri: 'https://techout.app/'}}
          style={{flex: 1}}
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {/* {renderProduct()} */}
      {renderContactPortal()}
    </SafeAreaView>
  );
};

export default TermsOfUse;
