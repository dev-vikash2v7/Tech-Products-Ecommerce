import {View, Text, SafeAreaView, Image} from 'react-native';
import React, {FC} from 'react';
import styles from './styles';
import {
  ButtonWithIcon,
  ProductCard,
  TextButton,
  UserCard,
} from '../../../Components';
import {imagePath, strings} from '../../../constants';
import {moderateScale, scale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';

interface OrderItemProps {
  navigation: any;
  route: any;
}
const OrderItem: FC<OrderItemProps> = ({navigation, route}) => {
  const {productDetail} = route.params;

  // Render

  function renderHeader() {
    return (
      <ButtonWithIcon
        icon={imagePath.icArrowLeft}
        onPress={() => navigation.goBack()}
        buttonContainerStyle={styles.backArrowCategory}
        label={strings.ORDER}
      />
    );
  }

  function renderStars() {
    const stars = [];

    for (let i = 0; i < 5; i++) {
      stars.push(
        <Image
          resizeMode="contain"
          key={i}
          source={imagePath.icStar}
          style={[
            styles.starsStyle,
            {marginLeft: i === 0 ? scale(17) : scale(5)},
          ]}
        />,
      );
    }

    return stars;
  }

  function renderProduct() {
    return (
      <View>
        <ProductCard
          productImage={{uri: productDetail.urls[0]}}
          name={productDetail.name}
          description={productDetail.details}
          price={productDetail.price}
        />
      </View>
    );
  }

  function renderUserCard() {
    return (
      <UserCard
        icon={imagePath.icUser2}
        iconStyle={styles.profileStyle}
        label="Kristine Jones"
        labelStyle={styles.namingStyle}
        smallText={`320 ${strings.REVIEW}`}
        starsComponent={renderStars()}
        rightComponent={
          <View>
            <Image
              resizeMode="contain"
              source={imagePath.icCall}
              style={styles.imageStyleee}
            />
          </View>
        }
      />
    );
  }

  function renderAsurity() {
    return (
      <View style={styles.assurityBox}>
        <Text style={styles.peaceText}>{strings.PEACE_OF_MIND}</Text>
        <View style={styles.shieldContainer}>
          <Image
            resizeMode="contain"
            source={imagePath.icWhiteShield}
            style={styles.shieldStyle}
          />
        </View>
      </View>
    );
  }

  function renderTotalPriceBox() {
    return (
      <View style={styles.totalPriceBox}>
        {/* SubTotal */}
        <View style={styles.sameStyle}>
          <Text style={styles.subtotalStyle}>{strings.SUBTOTAL}</Text>
          <Text style={styles.priceText}>{productDetail.price}</Text>
        </View>
        <View
          style={{
            height: 1,
            width: moderateScale(285),
            backgroundColor: colors.boxGrey,
            alignSelf: 'center',
          }}
        />
        {/* Buyer's Protection */}
        <View style={styles.sameStyle}>
          <Text style={styles.subtotalStyle}>{strings.BUYERS_PROTECTION}</Text>
          <Text style={styles.priceText}>$12</Text>
        </View>
        <View
          style={{
            height: 1,
            width: moderateScale(285),
            backgroundColor: colors.boxGrey,
            alignSelf: 'center',
          }}
        />

        {/* Total */}
        <View style={styles.sameStyle}>
          <Text style={styles.subtotalStyle}>{strings.TOTAL}</Text>
          <Text style={[styles.priceText, {color: colors.mainRed}]}>
            $11011
          </Text>
        </View>
      </View>
    );
  }

  function renderPlaceOrderButton() {
    return (
      <TextButton
        label={strings.PLACE_ORDER}
        buttonContainerStyle={styles.buttonContainerStyle}
        labelStyle={styles.labelStyle}
        onPress={() => {}}
      />
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderProduct()}
      {renderUserCard()}
      {renderAsurity()}
      {renderTotalPriceBox()}
      {renderPlaceOrderButton()}
    </SafeAreaView>
  );
};

export default OrderItem;
