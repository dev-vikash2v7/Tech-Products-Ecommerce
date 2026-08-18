import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, ProductCard, TextButton} from '../../../Components';
import {imagePath, strings} from '../../../constants';
import {useNavigation, useRoute} from '@react-navigation/native';
import colors from '../../../styles/colors';
import navigationStrings from '../../../constants/navigationStrings';
import {useDispatch, useSelector} from 'react-redux';
import {SubmitReview, createRefund} from '../../../redux/actions/refundActions';
import { Card, Title, Paragraph } from 'react-native-paper';
import OptionIssueCard from '../../../Components/OptionIssueCard';
import Axios from 'axios';

const options= [{
  title : "Order hasn't arrived yet"
},
{
  title : "Something is missing"
},
{
  title : "Item is different to as described"
},
{
  title : "Other"
},
]

const HaveAnIssue = () => {
  const state = useSelector(state => state?.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [writeIssue, setWriteIssue] = useState('');
  const navigation: any = useNavigation();
  const [check , setCheck] = useState(false)

  const route: any = useRoute();
  console.log(route);
  const {item} = route.params;
  const product = item.product;

  const handlePress = (title : string) =>{
    setCheck(true)
    setWriteIssue(title)
  }
  const  handleSubmit = () => {
    setLoading(true)
    dispatch(
      SubmitReview({
        reason: writeIssue,
        productId: product?._id,
        setLoading: () => {
          setLoading(false);
        },
        navigation: () => {
          navigation.goBack();
        },
      }),
    );
  }

  // Renders

  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.ISSUE}
        />
      </View>
    );
  }

  function renderTextInput() {
    return check ? (
      <View>
        <Text style={styles.labelTextStyle}>Write Your Issue Here</Text>
      <View style={styles.writeReviewContainer}>
        <TextInput
          value={writeIssue}
          onChangeText={text => setWriteIssue(text)}
          multiline
          placeholder={strings.EXPLAIN_ISSUE}
          placeholderTextColor={colors.placeHolderTextColor}
          style={styles.writeReview}
        />
 
      </View>
      <TextButton
      label={strings.SUBMIT}
      onPress={handleSubmit}
      buttonContainerStyle={styles.buttonContainer}
      labelStyle={styles.submitText}
    />
      </View>
    ): null
  }

  function renderProductCard() {
    return (
      <View>
        <ProductCard
          productImage={{
            uri: product?.images[0],
          }}
          name={product?.title}
          description={product?.description}
          price={product?.currencySymbol + ' ' + product?.price}
        />
      </View>
    );
  }
  function renderOptionCard(){
    return (
      <View>
      {options.map((option) => (
        <TouchableOpacity key={option.title} onPress={() => handlePress(option.title)}>
          <OptionIssueCard title={option.title} />
        </TouchableOpacity>
      ))}
    </View>
    )
  }
  console.log('teststtststs', state?.access_token);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      {renderHeader()}
      {renderProductCard()}
      {renderOptionCard()}
      {renderTextInput()}
      {/* <TouchableOpacity
        onPress={() => {
          if (!state?.userDetails?.accountId) {
            navigation.navigate(navigationStrings.SET_UP_STRIPE);
          } else {
            setLoading(true);
            dispatch(
              createRefund({
                transactionId: '7657567',
                refundAmount: state?.currentChatRoom?.offer,
                reason: writeIssue,
                requestedBy: state?.userDetails?._id,
                setLoading: () => {
                  setLoading(false);
                },
                navigation: () => {
                  navigation.goBack();
                },
              }),
            );
            // callHandleOfferAccept(true);
          }
        }}> */}
        {/* {loading ? (
          <Text style={styles.request}>Loading...</Text>
        ) : (
          <Text style={styles.request}>{strings.REQUEST_FOR_REFUND}</Text>
        )}
      </TouchableOpacity> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HaveAnIssue;
