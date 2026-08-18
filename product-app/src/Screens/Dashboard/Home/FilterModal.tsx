import {
  View,
  Text,
  Animated,
  TouchableWithoutFeedback,
  Modal,
  ViewStyle,
} from 'react-native';
import React, {useState, useEffect, useRef, FC} from 'react';
import {
  height,
  moderateScale,
  scale,
  verticalScale,
} from '../../../styles/responsiveSize';
import {IconButton, TextButton, TwoPointSlider} from '../../../Components';
import colors from '../../../styles/colors';
import {constants, imagePath, strings} from '../../../constants';
import styles from './styles';

interface SectionProps {
  containerStyle?: ViewStyle;
  title?: string;
  children?: any;
  filterValues?: any;
}

interface FilterModalProps {
  isVisible?: boolean;
  onClose?: any;
  onFilterChange?: (filterValues: any) => void;
  filterValues?: any;
}

const Section: FC<SectionProps> = ({containerStyle, title, children}) => {
  return (
    <View
      style={{
        marginTop: scale(24),
        ...containerStyle,
      }}>
      <Text style={styles.titleStyle}>{title}</Text>
      {children}
    </View>
  );
};

const FilterModal: FC<FilterModalProps> = ({
  isVisible,
  onClose,
  onFilterChange,
  filterValues,
}) => {
  const [tags, setTags] = useState<string>(
    filterValues?.tags ? filterValues?.tags : '',
  );
  const modalAnimatedValue = useRef(new Animated.Value(0)).current;
  const [showFilterModal, setShowFilterModal] = useState(isVisible);

  const [minPrice, setMinPrice] = useState(
    filterValues?.minPrice ? filterValues?.minPrice : 0,
  );
  const [maxPrice, setMaxPrice] = useState(
    filterValues?.maxPrice ? filterValues?.maxPrice : 1001,
  );

  const handlePriceRangeChange = (values: number[]) => {
    setMinPrice(values[0]);
    setMaxPrice(values[1]);
  };

  useEffect(() => {
    if (showFilterModal) {
      Animated.timing(modalAnimatedValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(modalAnimatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start(() => onClose());
    }
  }, [showFilterModal]);

  const modalY = modalAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height, height - verticalScale(450)],
  });

  function renderPriceRange() {
    return (
      <Section title={strings.PRICE_RANGE}>
        <View
          style={{
            alignItems: 'center',
          }}>
          <TwoPointSlider
            values={[minPrice, maxPrice]}
            min={0}
            prefix="£"
            onValuesChange={(values: number[]) =>
              handlePriceRangeChange(values)
            }
          />
        </View>
      </Section>
    );
  }

  function renderSort() {
    return (
      <Section title={strings.SORT_BY}>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}>
          {constants.tags.map((item, index) => {
            return (
              <TextButton
                key={`Tags-${index}`}
                label={item.label}
                labelStyle={{
                  color: item.id == tags ? colors.white : colors.black,
                  fontSize: scale(13),
                  fontFamily: 'Roboto-Regular',
                  fontWeight: '700',
                }}
                buttonContainerStyle={{
                  padding: verticalScale(10),
                  marginTop: verticalScale(15),
                  alignItems: 'center',
                  marginLeft: index == 1 || index == 3 ? scale(10) : 0,
                  borderRadius: moderateScale(30),
                  borderWidth: item.id == tags ? 0 : 1,
                  borderColor: item.id == tags ? '' : colors.lightGrey3,
                  backgroundColor:
                    item.id == tags ? colors.black : colors.white,
                }}
                onPress={() => setTags(item.id)}
              />
            );
          })}
        </View>
      </Section>
    );
  }

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.transparentBlack7,
        }}>
        {/* Transparent Background */}
        <TouchableWithoutFeedback onPress={() => setShowFilterModal(false)}>
          <View style={styles.transparentBackground} />
        </TouchableWithoutFeedback>
        <Animated.View style={[styles.mainFilter, {top: modalY}]}>
          {/* Header  */}
          <View style={styles.innerCont}>
            <Text style={styles.filterTextStyle}>{strings.FILTER}</Text>
            <IconButton
              iconStyle={{}}
              containerStyle={{}}
              icon={imagePath.icClose}
              onPress={() => setShowFilterModal(false)}
            />
          </View>

          {renderPriceRange()}
          {renderSort()}

          {/* Apply Button */}
          <TextButton
            label={strings.APPLY}
            buttonContainerStyle={styles.buttonContainerStyle}
            labelStyle={styles.labelStyle}
            onPress={() => {
              onFilterChange({
                tags: tags, // Pass the selected tag(s)
                minPrice: minPrice, // Pass the minPrice
                maxPrice: maxPrice, // Pass the maxPrice
              });
              setShowFilterModal(false);
            }}
          />
        </Animated.View>
      </View>
    </Modal>
  );
};

export default FilterModal;
