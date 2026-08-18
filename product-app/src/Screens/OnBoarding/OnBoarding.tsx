import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  ImageBackground,
  Image,
  Animated,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {constants} from '../../constants';
import colors from '../../styles/colors';
import {SIZES} from '../../styles/sizes';
import TextButton from '../../Components/TextButton';
import styles from './styles';
import {moderateScale} from '../../styles/responsiveSize';
import imagePath from '../../constants/imagePath';
import navigationStrings from '../../constants/navigationStrings';
import strings from '../../constants/lang';

interface OnBoardingProps {
  navigation: any;
}

const OnBoarding: React.FC<OnBoardingProps> = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = ({viewableItems}: {viewableItems: any}) => {
    setCurrentIndex(viewableItems[0].index);
  };

  const viewabilityConfigCallbackPairs: any = useRef([
    {onViewableItemsChanged},
  ]);

  const scrollX = useRef(new Animated.Value(0)).current;

  const flatListRef = useRef<FlatList | null>(null);

  const Dots = () => {
    const dotPosition = Animated.divide(scrollX, SIZES.width);
    return (
      <SafeAreaView style={styles.dotBehaviour}>
        {constants.onboarding_screens.map((item, index) => {
          const dotColor = dotPosition.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [
              colors.inactiveDots,
              colors.mainRed,
              colors.inactiveDots,
            ],
            extrapolate: 'clamp',
          });
          const dotWidth = dotPosition.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [10, 30, 10],
            extrapolate: 'clamp',
          });
          return (
            <Animated.View
              key={`dot-${index}`}
              style={[
                styles.dotstyle,
                {width: dotWidth, backgroundColor: dotColor},
              ]}
            />
          );
        })}
      </SafeAreaView>
    );
  };

  function renderFooter() {
    return (
      <View style={styles.footerContainer}>
        <View style={styles.paginationDots}>
          {currentIndex == constants.onboarding_screens.length - 1 ? null : (
            <Dots />
          )}
        </View>
        {currentIndex < constants.onboarding_screens.length - 1 && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              flatListRef?.current?.scrollToIndex({
                index: currentIndex + 1,
                animated: true,
              });
            }}
            style={styles.onBoardingButton}>
            <Image
              resizeMode="contain"
              source={imagePath.icOnBoardingArrow}
              style={styles.arrowStyle}
            />
          </TouchableOpacity>
        )}

        {currentIndex == constants.onboarding_screens.length - 1 && (
          <View style={styles.paddingStyles}>
            <TextButton
              label={strings.LETS_GET_STARTED}
              buttonContainerStyle={styles.getStartedButton}
              onPress={() => navigation.replace(navigationStrings.REGISTER)}
            />
          </View>
        )}
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
      }}>
      {/* Header Logo */}

      <Animated.FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        data={constants.onboarding_screens}
        scrollEventThrottle={16}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {
            useNativeDriver: false,
          },
        )}
        snapToAlignment="center"
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => `${item.id}`}
        renderItem={({item, index}) => {
          return (
            <View style={styles.mainScreen}>
              <View style={styles.secondStyle}>
                <Image
                  source={item.backgroundImage}
                  resizeMode="contain"
                  style={[
                    styles.imageStyle,
                    {height: index == 1 ? '92%' : '100%'},
                  ]}
                />
              </View>
              {/* Detail */}
              <View style={styles.imageDetail}>
                <Text style={styles.imageTitle}>{item.title}</Text>
                <Text style={styles.imageDescription}>{item.description}</Text>
              </View>
            </View>
          );
        }}
      />
      {/* Footer Section */}
      {renderFooter()}
    </View>
  );
};

export default OnBoarding;
