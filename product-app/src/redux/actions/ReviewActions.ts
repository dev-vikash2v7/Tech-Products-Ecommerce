import axios from 'axios';
import {baseURL} from '../../utils/ApiUtils';

export const submitReview =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state()?.auth?.access_token}`,
        'Content-Type': 'application/json',
      };

      let bodyContent = JSON.stringify({
        productId: vals?.productId,
        stars: vals?.stars,
        review: vals?.review,
        reviewFor: vals?.reviewFor,
      });

      let reqOptions = {
        url: `${baseURL}/product-review/`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log(response.data);

      vals?.setLoading();
      vals?.navigation();
    } catch (e) {
      vals?.setLoading();

      console.error(e, 'error in submit review');
    }
  };

export const getMyReviews = () => async (dispatch: any, state: any) => {
  let headersList = {
    Accept: '*/*',
    Authorization: `Bearer ${state()?.auth?.access_token}`,
  };

  let reqOptions = {
    url: `${baseURL}/product-review/my-reviews`,
    method: 'GET',
    headers: headersList,
  };

  await axios(reqOptions)
    .then(async function (response) {
      console.log('my reviews--------------------', response.data);
      await dispatch({
        type: 'set',
        myReviews: response.data?.data?.reverse(),
      });

      // vals?.fetchMessages(response.data?._id);
    })
    .catch(function (error) {
      console.error('Error in access chat', error);
    });
};

export const getReviewsOfSeller =
  (userId: any, setReviews: any) => async (dispatch: any, state: any) => {
    let headersList = {
      Accept: '*/*',
      Authorization: `Bearer ${state()?.auth?.access_token}`,
    };

    let reqOptions = {
      url: `${baseURL}/product-review/reviews/${userId}`,
      method: 'GET',
      headers: headersList,
    };

    await axios(reqOptions)
      .then(async function (response) {
        setReviews(response.data);

        // vals?.fetchMessages(response.data?._id);
      })
      .catch(function (error) {
        console.error('Error in access chat', error);
      });
  };
