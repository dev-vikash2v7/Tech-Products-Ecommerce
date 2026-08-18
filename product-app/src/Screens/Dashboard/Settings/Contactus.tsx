import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from 'react-native';
import React, {FC, useState} from 'react';
import styles from './styles';
import {ButtonWithIcon, LineDivider, ProductCard} from '../../../Components';
import {constants, imagePath, strings} from '../../../constants';
import {verticalScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import { TextInput , Button, Icon, ActivityIndicator } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { SendMail } from '../../../utils/api';

interface ContactUsProps {
  navigation: any;
}
const ContactUs: FC<ContactUsProps> = ({navigation}) => {

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const user: any = useSelector((state: any) => state?.auth?.userDetails);


  const handleSendEmail = async () => {
    try {
      setLoading(true);
      
    await  SendMail({
      from : user.email ,
      to : 'help@techout.app'  ,
        subject , 
        message
      })

      setLoading(false)
      Alert.alert('Email Sent Successfully.')

     
    } catch (error) {
      console.error('Error sending email:', error);
      Alert.alert('Error', 'Failed to send email. Please try again later.');
    }
    setLoading(false)

  };


  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={'Contact us'}
        />
      </View>
    );
  }

  function renderContactPortal() {
    return (
      <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        label="Subject"
        value={subject}
        onChangeText={text => setSubject(text)}
        style={{ marginBottom: 20, width: '100%' ,color:colors.textInputColor}}
      />
      <TextInput
        label="Message"
        value={message}
        onChangeText={text => setMessage(text)}
        multiline
        numberOfLines={8}
        style={{ marginBottom: 20, width: '100%' , color:colors.textInputColor }}
      />

      <Button mode="contained" onPress={handleSendEmail} style={{ width: '100%' }} disabled = {loading}>
     {loading ? 'Sending Email...':   'Submit'}
      </Button>
      <ActivityIndicator animating ={loading} size={25} style={{marginTop:4}}  />
    </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderContactPortal()}
    </SafeAreaView>
  );
};

export default ContactUs;
