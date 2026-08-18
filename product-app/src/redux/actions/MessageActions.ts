import axios from 'axios';
import {baseURL} from '../../utils/ApiUtils';

export const fetchMessages =
  (vals: any) => async (dispatch: any, state: any) => {
    // console.log('vals?.chatId', vals?.chatId);

    var config = {
      method: 'get',
      url: `${baseURL}/message/fetch_messages/${vals?.chatId}`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
      },
    };

    await axios(config)
      .then(function (response) {
        // console.log('fetch messages', response.data.data);

        dispatch({
          type: 'set',
          currentChatRoomMessages: response.data.data,
        });
        vals?.setFinalData(response.data.data);
        vals?.setLoading(false);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

export const openChatApiCall = (vals: any) => async (dispatch: any, state: any) => {
  // console.log('vals?.chatId', vals?.chatId);

  var config = {
    method: 'get',
    url: `${baseURL}/message/markAsRead/${vals?.chatId}`,
    headers: {
      Authorization: `Bearer ${state().auth.access_token}`,
    },
  };

  await axios(config)
    .then(function (response) {
      // console.log('fetch openChat', response.data);
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const updateOfferAction =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      // console.log('updateOfferAction', vals);
      var obj: any = state()?.auth?.currentChatRoom;

      obj.offer = vals?.offer
        ? vals?.offer
        : state()?.auth?.currentChatRoom?.product?.price;

      obj.offerAccepted = vals?.offerAccepted ? vals?.offerAccepted : false;

      obj.offerRejected = vals?.offerRejected ? vals?.offerRejected : false;

      // console.log('updateOfferAction obj : ', obj);
      dispatch({
        type: 'set',
        currentChatRoom: obj,
      });
      // dispatch({
      //     type: "set",
      //     currentChatRoomMessages: response.data.data,
      //   });
    } catch (e) {
      console.log(e);
    }
  };

export const sendMessageAction =
  (vals: any) => async (dispatch: any, state: any) => {
    // console.log("tetetetet");
    var data = JSON.stringify({
      content: vals?.content,
      chatId: vals?.chatId,
      mediaUrl: vals?.mediaUrl,
      price: vals?.price,
      offerAccepted: vals?.offerAccepted,
      deliveryDetails: vals?.deliveryDetails,
      orderSent: vals?.orderSent,
      orderReceived: vals?.orderReceived,
    });

    var config = {
      method: 'post',
      url: `${baseURL}/message/send_message`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
        'Content-Type': 'application/json',
      },
      data: data,
    };

    await axios(config)
      .then(function (response) {
        console.log('msg sent', response.data?.offer);

        var obj: any = state()?.auth?.currentChatRoom;
        console.log('msg sent', obj);
        obj.offer = response?.data?.offer
          ? response?.data?.offer
          : state()?.auth?.currentChatRoom?.product?.price;

        dispatch({
          type: 'set',
          currentChatRoom: obj,
        });
        // dispatch({
        //     type: "set",
        //     currentChatRoomMessages: response.data.data,
        //   });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

export const sendOfferAction =
  (vals: any) => async (dispatch: any, state: any) => {
    console.log(' ', vals);
    var data = JSON.stringify({
      content: vals?.content,
      chatId: vals?.chatId,
      mediaUrl: vals?.mediaUrl,
      price: vals?.price,
      offerAccepted: vals?.offerAccepted,
      deliveryDetails: vals?.deliveryDetails,
      orderSent: vals?.orderSent,
    });

    var config = {
      method: 'post',
      url: `${baseURL}/message/send_offer`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
        'Content-Type': 'application/json',
      },
      data: data,
    };

    await axios(config)
      .then(function (response) {
        console.log('msg sent', response.data);

        // dispatch({
        //   type: 'set',
        //   currentChatRoom: response.data.chat,
        // });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

export const updateMessageAction =
  (vals: any) => async (dispatch: any, state: any) => {
    // console.log("tetetetet");
    var data = JSON.stringify({
      content: vals?.content,
      chatId: vals?.chatId,
      mediaUrl: vals?.mediaUrl,
      price: vals?.price,
      offerAccepted: vals?.offerAccepted,
      offerRejected: vals?.offerRejected,
    });

    var config = {
      method: 'post',
      url: `${baseURL}/message/update_message/${vals?._id}`,
      headers: {
        Authorization: `Bearer ${state().auth.access_token}`,
        'Content-Type': 'application/json',
      },
      data: data,
    };

    await axios(config)
      .then(function (response) {
        console.log('msg sent', response.data);

        // dispatch({
        //     type: "set",
        //     currentChatRoomMessages: response.data.data,
        //   });
      })
      .catch(function (error) {
        console.log(error);
      });
  };
