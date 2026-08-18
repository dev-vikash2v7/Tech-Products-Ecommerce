import axios from 'axios';
import {Alert} from 'react-native';
import {baseURL} from '../../utils/ApiUtils';
// import Toast from "react-native-toast-message";

export const createRefund =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      console.log('vals?.transactionId', vals);
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state().auth.access_token}`,
        'Content-Type': 'application/json',
      };

      let bodyContent = JSON.stringify({
        transactionId: '64dc470be7d041fc0fe06029',
        refundAmount: vals?.refundAmount,
        reason: vals?.reason,
        requestedBy: vals?.requestedBy,
      });

      let reqOptions = {
        url: `${baseURL}/refunds`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log('success', response.data);

      //    dispatch({
      //     type: 'set',
      //     chatsRooms: uniqueArray,
      //   });
      Alert.alert('Refund Requested Successfully');
      vals?.navigation();
      vals?.setLoading();
    } catch (e) {
      console.log(e);
      vals?.setLoading();
    }
  };

  export const SubmitReview =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state().auth.access_token}`,
        'Content-Type': 'application/json',
      };

      let bodyContent = JSON.stringify({
        content: vals?.reason,
        productID: vals?.productId,
      });

      let reqOptions = {
        url: `${baseURL}/issue`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log('success', response.data);
      Alert.alert('Review Submitted Successfully');
      vals?.navigation();
      vals?.setLoading();
    } catch (e) {
      console.log(e);
      vals?.setLoading();
    }
  };
