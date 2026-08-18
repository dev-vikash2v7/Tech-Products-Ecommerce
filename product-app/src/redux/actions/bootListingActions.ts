import axios from 'axios';
import {baseURL} from '../../utils/ApiUtils';

export const boostProduct =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state().auth.access_token}`,
      };

      let bodyContent = JSON.stringify({
        days: vals?.days,
        budget: vals?.budget,
        discountType: vals?.discountType,
        discountAmount: vals?.discountAmount,
        endDate: vals?.endDate,
        transactionId: vals?.transactionId,
        product: vals?.product,
        boostedBy: state().auth.userDetails._id,
      });

      let reqOptions = {
        url: `${baseURL}/boost-listings/`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      // console.log('response boost', response);

      vals?.navigate();
      vals?.setLoading(false);
    } catch (e) {
      console.error('error', e);
      vals?.setLoading(false);
    }

    // dispatch({
    //   type: 'set',
    //   payload: response.data?.data,
    // });
  };

export const getBoostedProducts = (vals: any) => async (dispatch: any, state: any) => {
  try {
    let headersList = {
      Accept: '*/*',
      Authorization: `Bearer ${state().auth.access_token}`,
    };

    let reqOptions = {
      url: `${baseURL}/boost-listings/`,
      method: 'GET',
      headers: headersList,
    };

    let response = await axios.request(reqOptions);

    // let temp = []
    // response.data.data.forEach((item:any)=> (item && item.product && item.product.images) && temp.push(item.product))
    // console.log('items : '  , temp) 

    dispatch({
      type: 'set',
      boostedProducts: response.data.data,
    });

    vals?.setLoading();

  } catch (e) {
    console.error('error', e);
  }
};
