import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {baseURL} from '../../utils/ApiUtils';

export const enableStripe = async (email: string, accountID: string | null) => {
  try {
    const payload = accountID ? {email, accountID} : {email};
    const resp = await axios.post(
      `${baseURL}/stripe/create_connect_account`,
      payload,
    );

    return resp.data;
  } catch (err) {
    throw new Error('Failed...');
  }
};

export const updateUserWithAccountId = async (accountID: string) => {
  try {
    const accessToken = await AsyncStorage.getItem('access_token');
    const resp = await axios.post(
      `${baseURL}/update-user`,
      {
        accountID,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    return resp.data;
  } catch (err) {
    throw new Error('Failed...');
  }
};
