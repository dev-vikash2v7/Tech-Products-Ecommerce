import {View, Text, Image, SafeAreaView} from 'react-native';
import React from 'react';
import styles from './styles';
import {imagePath, strings} from '../../constants';
import {moderateScale, verticalScale} from '../../styles/responsiveSize';
import {TextButton} from '../../Components';

const ItemSubmitted: React.FC = () => {
  // Renders
  function renderItemSubmittedBox() {
    return (
      <View
        style={[
          styles.stripeBox,
          {
            height: moderateScale(462),
            position: 'absolute',
            bottom: verticalScale(110),
          },
        ]}>
        {/* Stripe Logo */}
        <Image
          resizeMode="contain"
          source={imagePath.icDots}
          style={styles.logoStyle}
        />

        {/* Stripe Text */}
        <Text style={[styles.connectStripe, {textAlign: 'center'}]}>
          {strings.YOUR_ITEM_HAS_BEEN_UPLOADED}
        </Text>
        <Text style={styles.smallText}>{strings.YOUR_ITEM_WILL_BE_LIVE}</Text>
        <Text style={styles.smallText}>
          {strings.YOU_WILL_RECEIVE_AN_EMAIL}
        </Text>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <Image
        resizeMode="contain"
        source={imagePath.icPosted}
        style={styles.postedItemWallpaper}
      />
      {renderItemSubmittedBox()}

      <TextButton
        label={strings.SHARE_ITEM}
        buttonContainerStyle={styles.buttonContainerStylesItem}
        labelStyle={styles.labelStyle}
        onPress={() => {}}
      />
    </SafeAreaView>
  );
};

export default ItemSubmitted;
