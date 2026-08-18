import {View, Text, SafeAreaView, Image} from 'react-native';
import React from 'react';
import styles from './styles';
import {ButtonWithIcon, TextButton} from '../../Components';
import {imagePath, strings} from '../../constants';
import {moderateScale, scale, verticalScale} from '../../styles/responsiveSize';
import navigationStrings from '../../constants/navigationStrings';

interface BoostYourItemProps {
  navigation: any;
}
const BoostYourItem: React.FC<BoostYourItemProps> = ({navigation}) => {
  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.SELL_YOUR_ITEM}
          customLabelStyle={{paddingRight: scale(100)}}
        />
      </View>
    );
  }

  function renderBoostPost() {
    return (
      <View style={[styles.stripeBox, {height: moderateScale(520)}]}>
        {/* Stripe Logo */}
        <Image
          resizeMode="contain"
          source={imagePath.icRocketHouse}
          style={styles.logoStyle}
        />
        <Image
          resizeMode="contain"
          source={imagePath.icRocket}
          style={styles.rocket}
        />
        {/* Stripe Text */}
        <Text style={styles.connectStripe}>{strings.WANT_TO_BOOST}</Text>
        <Text style={styles.smallText}>{strings.LOREM_IPSUM}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderBoostPost()}
      <Text
        onPress={() => navigation.navigate(navigationStrings.ITEM_SUBMITTED)}
        style={styles.skipStyle}>
        {strings.SKIP_FOR_NOW}
      </Text>
      <TextButton
        label={strings.YES_BOOST_NOW}
        buttonContainerStyle={styles.buttonContainerStyles}
        labelStyle={styles.labelStyle}
        onPress={() => {}}
      />
    </SafeAreaView>
  );
};

export default BoostYourItem;
