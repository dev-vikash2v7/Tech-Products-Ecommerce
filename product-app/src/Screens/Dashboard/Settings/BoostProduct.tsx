import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, LineDivider, ProductCard} from '../../../Components';
import {constants, imagePath, strings} from '../../../constants';
import {scale, textScale, verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import {placeholderProduct} from '../../../constants/constants';
import {heightToDp, widthToDp} from '../../../utils/responsive';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import RNPickerSelect from 'react-native-picker-select';
import navigationStrings from '../../../constants/navigationStrings';

interface BoostProductProps {
  navigation: any;
}
const BoostProduct: FC<BoostProductProps> = ({navigation, route}) => {
  const {productDetail} = route.params;

  const [duration, setDuration] = useState();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [estimatedBudget, setEstimatedBudget] = useState(0);
  const [discountType, setDiscountType] = useState(null);
  const [discounts, setDiscount] = useState(0);
  const [open, setOpen] = useState(false);

  const [isModalVisible, setModalVisible] = useState(false);
  const [selectPage, setSelectedPage] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState(null);

  const MAX_DURATION = 365; // 365 days in a year

  const [dropOpen, setDropOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label: 'Apple', value: 'apple'},
    {label: 'Banana', value: 'banana'},
  ]);

  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={'Supercharge this listing'}
        />
      </View>
    );
  }

  function renderProduct() {
    return (
      <View>
        <ProductCard
          productImage={{
            uri: productDetail?.images[0]
              ? productDetail?.images[0]
              : placeholderProduct,
          }}
          name={productDetail?.title}
          description={productDetail?.description}
          price={`£ ${productDetail?.price}`}
        />
      </View>
    );
  }

  function renderOptionModal() {
    const options = [
      {label: 'No Discounts', value: 'no'},
      {label: 'Fixed', value: 'fixed'},
      {label: 'Percentage', value: 'percentage'},
    ];

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {
          setModalVisible(!isModalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionButton}
                onPress={() => {
                  setSelectedOption(option.value);
                  setModalVisible(!isModalVisible);
                }}>
                <Text style={styles.optionText}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    );
  }

  const calculateBudget = () => {
    const multiplier = selectPage === 'homepage' ? 2 : 1;
    if (duration) {
      const budget = duration * multiplier;
      setEstimatedBudget(budget);
    }
  };

  useEffect(() => {
    calculateBudget();
  }, [selectPage, duration]);

  function renderFields() {
    return (
      <View style={{}}>
        <View>
          <View
            style={
              {
                // flexDirection: 'row',
                //   justifyContent: 'space-between',
                //   alignItems: 'center',
              }
            }>
            {/* Title */}
            <View>
              <DatePicker
                modal
                mode={'date'}
                open={open}
                date={currentDate}
                onConfirm={date => {
                  setOpen(false);
                  if (date < new Date()) {
                    Alert.alert('Please select a date after today');
                    return;
                  }
                  const days = moment(new Date(date)).diff(moment(), 'days');
                  if (days > MAX_DURATION) {
                    Alert.alert(
                      `Maximum duration is ${MAX_DURATION} days (1 year).`,
                    );
                    return;
                  }
                  setCurrentDate(date);
                  setDuration(days);
                  setEstimatedBudget(days);
                }}
                onCancel={() => {
                  setOpen(false);
                }}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 20,
              }}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedPage('homepage');
                  calculateBudget('homepage');
                }}
                style={{
                  padding: 10,
                  borderWidth: 1,
                  borderColor: colors.borderColor,
                  borderRadius: 5,
                  marginRight: 10,
                  backgroundColor:
                    selectPage === 'homepage'
                      ? colors.primaryColor
                      : 'transparent',
                }}>
                <Text
                  style={{
                    color:
                      selectPage === 'homepage' ? colors.white : colors.black,
                  }}>
                  Homepage
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setSelectedPage('categories');
                  calculateBudget('categories');
                }}
                style={{
                  padding: 10,
                  borderWidth: 1,
                  borderColor: colors.borderColor,
                  borderRadius: 5,
                  backgroundColor:
                    selectPage === 'categories'
                      ? colors.primaryColor
                      : 'transparent',
                }}>
                <Text
                  style={{
                    color:
                      selectPage === 'categories' ? colors.white : colors.black,
                  }}>
                  Categories Page
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                marginHorizontal: widthToDp(8),
                marginVertical: heightToDp(4),
              }}>
              <TouchableOpacity
                value={open}
                onPress={() => setOpen(!open)}
                style={{
                  padding: 15,
                  borderWidth: 1,
                  borderRadius: 100,
                  borderColor: colors.borderColor,
                }}>
                <Text
                  style={{
                    fontSize: textScale(16),
                    color: duration ? colors.black : colors.borderColor,
                  }}>
                  {duration
                    ? `${duration} ${duration > 1 ? 'days' : 'day'}`
                    : 'Promotion Duration'}
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                marginHorizontal: widthToDp(8),
                marginBottom: heightToDp(4),
                padding: 15,
                borderWidth: 1,
                borderRadius: 100,
                borderColor: colors.borderColor,
                flexDirection: 'row',
                alignItems: 'center', // Ensure vertical alignment is centered for all items
              }}>
              {/* pound symbol */}

              <View style={{flexDirection:'row' , alignItems:'center'}}>
              <Text
                style={{
                  fontSize: textScale(16), // Increase the font size here
                  color: colors.black,
                  marginRight: 5, // Add some spacing between the pound symbol and the input field
                }}>
                £{''}
              </Text>

              <TextInput
                value={estimatedBudget.toString()}
                onChangeText={(e: any) => {
                  let budget = parseInt(e, 10);
                  if (isNaN(budget)) budget = 0;

                  // Ensure the budget doesn't exceed the maximum duration
                  if (budget > MAX_DURATION) {
                    budget = MAX_DURATION;
                    Alert.alert(
                      `Maximum duration is ${MAX_DURATION} days (1 year).`,
                    );
                  }

                  setEstimatedBudget(budget);
                  setDuration(budget);
                  setCurrentDate(moment().add(budget, 'days').toDate());
                }}
                placeholder={'Estimated Budget'}
                keyboardType={'number-pad'}
                placeholderTextColor={colors.placeHolderTextColor}
                style={{
                  // width: widthToDp(90),
                  color:colors.textInputColor
                }}
              />
              </View>

            </View>

            {/* <View style={styles.selectOptionView}>
              <TouchableOpacity
                onPress={() => setModalVisible(true)}
                style={styles.selectOptionButton}>
                <Text style={styles.selectOptionText}>
                  {selectedOption ? selectedOption : 'Select an Option'}
                </Text>
              </TouchableOpacity>
            </View>
            {renderOptionModal()} */}


            <View
              style={{
                marginHorizontal: widthToDp(8),
                marginVertical: widthToDp(4),
              }}>
              {['fixed', 'percentage'].includes(discountType) && (
                <TextInput
                  value={discounts}
                  onChangeText={(e: any) => setDiscount(e)}
                  placeholder={'Discount Options'}
                  placeholderTextColor={colors.placeHolderTextColor}
                  style={{
                    padding: 15,
                    color: colors.textInputColor,
                    fontSize: textScale(16),
                    borderWidth: 1,
                    borderRadius: 100,
                    borderColor: colors.borderColor,
                  }}
                />
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{flex: 1}}>
        {renderHeader()}
        {renderProduct()}
        {renderFields()}
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={{
            position: 'absolute',
            bottom: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primaryColor,
            width: widthToDp(90),
            borderRadius: 100,
            paddingVertical: 13,
          }}
          onPress={() => {
            console.log('jkfhgerjdghvddiscounts', discounts);
            navigation.navigate('PayBoostListing', {
              productDetail: productDetail,
              amount: estimatedBudget,
              days: duration,
              discountType: discountType,
              discountAmount: discounts,
              endDate: currentDate,
            });
          }}>
          <Text
            style={[
              {
                color: colors.white,
                fontWeight: '800',
                fontSize: textScale(16),
              },
            ]}>
            Supercharge This Listing
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default BoostProduct;
