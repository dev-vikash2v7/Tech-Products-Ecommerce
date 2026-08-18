import {SafeAreaView, ScrollView, View} from 'react-native';
import CustomCard from './CustomCard';
import DeliveryGuidenceCard from './DeliveryGuidenceCard';
import navigationStrings from '../constants/navigationStrings';
import ButtonWithIcon from './ButtonWithIcon';
import {dummyData, imagePath, strings} from '../constants';
import styles from '../Screens/Dashboard/Profile/styles';
interface MyDeliveryProps {
  navigation: any;
}

const DeliveryGuildence: React.FC<MyDeliveryProps> = ({navigation}) => {
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.MY_GUIDENCE}
          customLabelStyle={{paddingRight: 120}}
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView>
        <DeliveryGuidenceCard
          title="TechOut Delivery Guidelines"
          content={`Before you ship your item to the buyer, we want to remind you of a few key steps to ensure a smooth and successful transaction:

1. Verify the Delivery Address:\n Please double-check the buyer's delivery address in your sale confirmation. Accuracy here is crucial to avoid any delivery issues.
        
2. Quality Check:\n Ensure that the item you're shipping matches the pictures and description provided in your listing. This includes verifying that the product is in working condition.
        
3. Secure Packaging:\n Proper packaging is essential to protect the item during transit. Use appropriate materials and ensure the item is well-cushioned and securely sealed.
        
4. Tracked Delivery is a Must:\n We strongly recommend using a tracked delivery service. This provides peace of mind for both you and the buyer, as it allows the package to be tracked in real-time.
        
5. Notify the Buyer:\n Once the item is dispatched, please inform the buyer and provide them with the tracking details. This enables them to anticipate the delivery.
        
6. Payment Release:\n Be assured, your payment will be released once the buyer acknowledges receipt of the item. If no confirmation is received, payment will automatically be released after 5 working days from the delivery date according to the tracking information.
        
By following these guidelines, you help ensure a trustworthy and reliable shopping experience on TechOut. Thank you for your cooperation and for being a valued member of our community.        
`}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

export default DeliveryGuildence;
