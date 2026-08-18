import axios from 'axios';
import {baseURL} from '../../utils/ApiUtils';

export const getMyTransactions = () => async (dispatch: any, state: any) => {
  try {
    let headersList = {
      Accept: '*/*',
      Authorization: `Bearer ${state()?.auth?.access_token}`,
    };

    let reqOptions = {
      url: `${baseURL}/transactions/my`,
      method: 'GET',
      headers: headersList,
    };

    let response = await axios.request(reqOptions);
    console.log('transac', response.data);

    dispatch({
      type: 'set',
      myTransactions: response.data?.transactions,
    });
  } catch (e) {
    console.error('error getting my transactions', e);
  }
};
