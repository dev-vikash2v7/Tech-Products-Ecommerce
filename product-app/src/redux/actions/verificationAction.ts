import axios from 'axios';

import {baseURL} from '../../utils/ApiUtils';

export const getSessionInfo = () => async (dispatch: any, state: any) => {
  try {
    let headersList = {
      Accept: '*/*',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${state?.auth?.access_token}`,
    };

    let reqOptions = {
      url: `${baseURL}/veriff/get-session-info`,
      method: 'GET',
      headers: headersList,
    };

    let response = await axios.request(reqOptions);
    console.log(response.data);
    if (
      response.data?.message ==
      'We will let you know once the process is completed'
    ) {
      console.log('message', response.data?.message);
      dispatch({
        type: 'set',
        isVerified: true,
      });
    } else {
    }
  } catch (error) {
    throw new Error('Something went wrong');
  }
};

export const getSessionId =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state()?.auth?.access_token}`,
        'Content-Type': 'application/json',
      };

      let bodyContent = JSON.stringify({
        firstName: vals?.firstName,
        lastName: vals?.lastName,
        _id: vals?._id,
      });

      let reqOptions = {
        url: `${baseURL}/veriff/get-session-id`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      console.log('The data is=====>', reqOptions);

      let response = await axios.request(reqOptions);
      console.log('The data is=====>', response);
    } catch (err: any) {
      throw new Error('Something went wrong: ' + err);
    }
  };

export const setIsVerified = () => async (dispatch: any, state: any) => {
  const resp = await axios.post(
    `${baseURL}/update-user`,
    {
      isVerified: true,
    },
    {
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
      },
    },
  );

  console.log('respsps', resp?.data?.user);
  dispatch({
    type: 'set',
    isVerified: true,
    userDetails: resp.data?.user,
  });
};
