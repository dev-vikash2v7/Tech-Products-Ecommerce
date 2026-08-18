import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import navigationStrings from '../../constants/navigationStrings';
import {baseURL} from '../../utils/ApiUtils';
import {setOneSignalExternalId} from '../../services/OneSignal';
import useSnackbar from '../../utils/useSnackbar';


const {showError, showSuccess} = useSnackbar();

const apiClient = axios.create({
  baseURL,

  headers: {
    'Content-Type': 'application/json',
  },
});

export const getOTP = async (number: string) => {
  try {
    const response = await apiClient.post('/twilio/code', {
      number: `${number}`,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw new Error('Failed to send the code. Please try again later.');
  }
};

export const getOTPForLogin = async (number: string) => {
  try {
    const response = await apiClient.post('/twilio/code-login', {
      number: `${number}`,
    });

    const {success, message} = response.data;

    console.log(response.data);

    if (!success) {
      showError(message);
      return null;
    }

    return response.data;
  } catch (error) {
    console.log(error);
    if (error) {
      // throw new Error(error);
    } else {
      throw new Error('Failed to send the code. Please try again later.');
    }
  }
};

export const logoutUser = (vals: any) => async (dispatch: any, state: any) => {
  dispatch({
    type: 'set',
    userDetails: [],
    chatsRooms: [],
    access_token: '',
    myProducts: [],
    products: [],
    currentChatRoom: [],
    currentChatRoomMessages: [],
    verificationData: [],
    productByCategory: [],
  });
  vals?.navigation();
};

export const verifyOTP =
  (number: string, code: string, navigation: any) =>
  async (dispatch: any, state: any) => {
    try {
      const resp = await apiClient.post('/twilio/verify', {
        number,
        code,
      });
      console.log('testing ', resp.data?.access_token);
      await AsyncStorage.setItem('access_token', resp.data?.access_token);

      setOneSignalExternalId(resp.data.user._id);

      dispatch({
        type: 'set',
        access_token: resp.data.access_token,
        userDetails: resp.data.user,
      });

      if (resp.data.access_token && !resp.data.isNewUser) {
        if (resp?.data?.user?.isVerified) {
          navigation.replace(navigationStrings.MAIN, {
            screen: navigationStrings.MAIN_LAYOUT,
          });
        } else {
          navigation.replace(navigationStrings.MAIN, {
            screen: navigationStrings.VERIFY_YOURSELF,
          });
        }
      } else {
        navigation.replace(navigationStrings.CREATING_PROFILE);
      }
    } catch (err: any) {
      throw new Error('Failed to send the code. Please try again later.');
    }
  };

export const createProfile = vals => async (dispatch: any, state: any) => {
  try {
    console.log('state().auth.access_token', state().auth.access_token);
    const resp = await axios.post(
      `${baseURL}/update-user-profile`,
      {
        firstName: vals.firstName,
        lastName: vals.lastName,
        email: vals.email.toLowerCase(),
        profileImageUrl: vals.profileImageUrl,
      },
      {
        headers: {
          Authorization: `Bearer ${state().auth.access_token}`,
        },
      },
    );
    console.log('resp.dataresp.data', resp.data);
    vals?.setLoading();
    // return;
    // return resp.data;

    dispatch({
      type: 'set',
      userDetails: resp.data?.user,
    });
    vals.navigation();
  } catch (err: any) {
    vals?.setLoading();

    throw new Error('Failed to send the code. Please try again later.');
  }
};

export const updateUserProfile = vals => async (dispatch: any, state: any) => {
  try {
    console.log('state().auth.access_token', state().auth.access_token);
    const resp = await axios.post(`${baseURL}/update-user`, vals, {
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
      },
    });
    console.log('resp.dataresp.data', resp.data);
    // vals?.setLoading();
    // return;
    // return resp.data;

    dispatch({
      type: 'set',
      userDetails: resp.data?.user,
    });
    // vals.navigation();
  } catch (err: any) {
    vals?.setLoading();

    throw new Error('Failed to send the code. Please try again later.');
  }
};
