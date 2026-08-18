import axios from 'axios';
import {Alert} from 'react-native';
import {baseURL} from '../../utils/ApiUtils';

export const createPaymentIntent =
  (vals: any) => async (dispatch: any, state: any) => {
    console.log(response.data);
  };

export const payoutUser = (vals: any) => async (dispatch: any, state: any) => {
  try {
    let headersList = {
      Accept: '*/*',
      Authorization: `Bearer ${state().auth.access_token}`,
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      recipientAccountId: vals?.recipientAccountId,
      amount: vals?.amount,
    });

    let reqOptions = {
      url: `${baseURL}/stripe/send-payment`,
      method: 'POST',
      headers: headersList,
      data: bodyContent,
    };

    let response = await axios.request(reqOptions);
    console.log('test', response?.data);

    if (response?.data?.success) {
      vals?.callSubmitReview();
      console.log(response.data);
    } else {
      vals?.setLoading();
      // Alert.alert(
      //   response?.data ? response?.data.message : 'Something went wrong',
      // );
      vals?.callSubmitReview();
    }
  } catch (e) {
    console.log(e);
  }
};
