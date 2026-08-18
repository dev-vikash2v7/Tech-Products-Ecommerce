import axios from 'axios';
import { baseURL } from '../../utils/ApiUtils';
// import Toast from "react-native-toast-message";

export const SET_NOTIFICATIONS = 'SET_NOTIFICATIONS';

// Action Creators
export const setNotifications = (notifications) => ({
  type: SET_NOTIFICATIONS,
  payload: notifications,
});

export const fetchChats = (vals: any) => async (dispatch: any, state: any) => {
  var config = {
    method: 'get',
    url: `${baseURL}/chat/fetch_chats`,
    headers: {
      Authorization: `Bearer ${state().auth.access_token}`,
    },
  };

  await axios(config)
    .then(function (response) {
      // console.log('chats ahoy', response.data);
      const uniqueArray = [];
      const uniqueUsers = new Set();

      for (const obj of response.data) {
        const users = JSON.stringify(obj.users);
        const reverseUsers = JSON.stringify(obj.users.slice().reverse());

        if (!uniqueUsers.has(users) && !uniqueUsers.has(reverseUsers)) {
          uniqueArray.push(obj);
          uniqueUsers.add(users);
        }
      }
      dispatch({
        type: 'set',
        chatsRooms: uniqueArray,
      });
      vals?.setLoading();
    })
    .catch(function (error) {
      console.error('Error in fecthchats', error);
      vals?.setLoading();
    });
};

export const fetchNotificationsData =
  () => async (dispatch: any, state: any) => {
    var config = {
      method: 'get',
      url: `${baseURL}/notifications`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
      },
    };

    await axios(config)
      .then(function (response) {
        // console.log('notifications ahoy', response.data);
        dispatch(setNotifications(response.data));
      })
      .catch(function (error) {
        console.error('Error in fetchNotificationsData', error);
      });
  };

export const markNotificationsAsSeen =
  () => async (dispatch: any, state: any) => {
    const config = {
      method: 'post',
      url: `${baseURL}/notifications/markAsSeen`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
      },
    };

    try {
      await axios(config)
        .then(function (response) {
          // console.log('response.data ', response.data);
          dispatch(setNotifications(response.data));
        })
        .catch(function (error) {
          console.error('Error in fetchNotificationsData', error);
        });
    } catch (error) {
      console.log(error);
      console.error('Error in markNotificationsAsSeen', error);
    }
  };

export const accessChat = (vals: any) => async (dispatch: any, state: any) => {
  // console.log('vals?.userId', vals?.userId);
  var config = {
    method: 'get',
    url: `${baseURL}/chat/access_chats/${vals?.userId}/${vals?.productId}`,
    headers: {
      Authorization: `Bearer ${state().auth.access_token}`,
    },
  };

  await axios(config)
    .then(async function (response) {
      console.log('chats accessed ahoy', response.data);
      await dispatch({
        type: 'set',
        currentChatRoom: response.data,
      });

      vals?.callSocket(response.data?._id);
      // vals?.fetchMessages(response.data?._id);
    })
    .catch(function (error) {
      console.error('Error in access chat', error);
    });
};
