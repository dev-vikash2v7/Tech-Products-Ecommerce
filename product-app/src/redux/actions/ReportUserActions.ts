import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {Alert} from 'react-native';
import navigationStrings from '../../constants/navigationStrings';
import {baseURL} from '../../utils/ApiUtils';

export const ReportUserAction =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',

        'Content-Type': 'application/json',
      };

      let bodyContent = JSON.stringify({
        userReported: vals?.userReported,
        reportedBy: state()?.auth?.userDetails?._id,
        reportReason: vals?.reportReason,
      });

      let reqOptions = {
        url: `${baseURL}/reportusers`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log(response.data);
      if (response?.data?.success) {
        vals?.setLoading();
        vals?.navigate();
        Alert.alert('User Reported Successfully');
      } else {
        vals?.setLoading();
        Alert.alert('User Report already exists');
      }
    } catch (error) {
      vals?.setLoading();
      console.error('error on report user', error);
    }
  };
