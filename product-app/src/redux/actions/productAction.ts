import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { baseURL } from '../../utils/ApiUtils';

export const createProduct = async (
  title: string,
  category: string,
  description: string,
  condition: string,
  images: [],
  price: string,
) => {
  try {
    const accessToken = await AsyncStorage.getItem('access_token');
    const resp = await axios.post(
      `${baseURL}/product`,
      {
        title,
        category,
        description,
        condition,
        images,
        price,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    return resp.data;
  } catch (err: any) {
    throw new Error('Failed to send the code. Please try again later.');
  }
};

export const updateProduct = async (
  productId: string,
  title: string,
  category: string,
  description: string,
  condition: string,
  images: [],
  price: string,
) => {
  try {
    const accessToken = await AsyncStorage.getItem('access_token');
    const resp = await axios.post(
      `${baseURL}/product/${productId}`,
      {
        title,
        category,
        description,
        condition,
        images,
        price,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    return resp.data;
  } catch (err: any) {
    throw new Error('Failed to update the product. Please try again later.');
  }
};

export const Productbought =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      const accessToken = state()?.auth?.access_token;
      const resp = await axios.post(
        `${baseURL}/product/update_bought/${vals?.productId}`,

        vals,

        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      // console.log('resposne', resp.data);
      vals?.navigation();
    } catch (err: any) {
      throw new Error(
        'Failed to update the product. Please try again later.',
        err,
      );
    }
  };


// Action to subscribe a user
export const subscribeUser = (vals: any) => async (dispatch: any, state: any) => {
  try {
    const accessToken = state()?.auth?.access_token;
    const userId = state()?.auth?.userDetails?._id;


    // const response = await axios.post(
    //   `${baseURL}/subscribe`,
    //   { subscriptionId: vals?.subscriptionId },
    //   { headers: { Authorization: `Bearer ${accessToken}` } }
    // );

    const response = await axios.put(
      `${baseURL}/admin/user/${userId}/updateUserSubscription`,
      { subscriptionId: vals?.subscriptionId },
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    console.log('subscribeUser : response = ' , response.data)

    vals?.navigation();
  } catch (error) {
    throw new Error('Failed to subscribe. Please try again later.');
  }
};

// Action to check subscription validity
export const checkSubscriptionValidity = () => async (dispatch: any, state: any) => {
  try {
    const accessToken = state()?.auth?.access_token;
    const userId = state()?.auth?.userDetails?._id;

    // const response = await axios.get(
    //   `${baseURL}/check-subscription`,
    //   { headers: { Authorization: `Bearer ${accessToken}` } }
    // );
    const response = await axios.get(
      `${baseURL}/admin/user/${userId}/getUserSubscription`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    return response.data;
  } catch (error) {
    console.log(error)

    throw new Error('Failed to check subscription. Please try again later.');
  }
};

export const getAllProducts =
  (searchText: string, filters: any) => async (dispatch: any, state: any) => {
    try {
      console.log('object');

      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state().auth.access_token}`,
      };

      let reqOptions = {
        url: `${baseURL}/product`,
        method: 'GET',
        headers: headersList,
        params: {
          search: searchText,
          tag: filters.tags, // Use the tags filter from the filters object
          minPrice: filters.minPrice, // Add the minPrice filter
          maxPrice: filters.maxPrice, // Add the maxPrice filter
        },
      };

      let resp = await axios.request(reqOptions);
      // console.log('products', resp.data);
      dispatch({
        type: 'set',
        products: resp.data?.docs,
      });
      // vals?.setLoading();
      // return resp.data;
    } catch (err: any) {
      throw new Error('Failed to send the code. Please try again later.');
    }
  };

  export const getUserProducts =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state().auth.access_token}`,
      };

      let reqOptions = {
        url: `${baseURL}/product`,
        method: 'GET',
        headers: headersList,
        params: {
          userId: vals.userId,
        },
      };

      let resp = await axios.request(reqOptions);
      console.log('products', resp.data);
      dispatch({
        type: 'set',
        products: resp.data?.docs,
      });
      // vals?.setLoading();
      // return resp.data;
    } catch (err: any) {
      throw new Error('Failed to send the code. Please try again later.');
    }
  };

export const getProductsByCategory =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      console.log('vals?.category', vals?.category);
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state().auth.access_token}`,
      };

      let reqOptions = {
        url: `${baseURL}/product/cat/${vals?.category}`,
        method: 'GET',
        headers: headersList,
        params: {
          search: vals?.searchText,
          tag: vals?.filters?.tags, // Use the tags filter from the filters object
          minPrice: vals?.filters?.minPrice, // Add the minPrice filter
          maxPrice: vals?.filters?.maxPrice, // Add the maxPrice filter
        },
      };

      let resp = await axios.request(reqOptions);
      console.log(resp.data);

      console.log('products', resp.data);
      dispatch({
        type: 'set',
        productByCategory: resp.data?.docs,
      });
      vals?.setLoading();
      // return resp.data;
    } catch (err: any) {
      console.log(err);
      throw new Error('Could not send request');
    }
  };

export const toggleFavourite =
  (vals: any) => async (dispatch: any, state: any) => {
    console.log('response.data fav toggle called');
    let headersList = {
      Accept: '*/*',

      Authorization: `Bearer ${state()?.auth?.access_token}`,
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      productId: vals?.productId,
    });

    let reqOptions = {
      url: `${baseURL}/favorites/toggle`,
      method: 'POST',
      headers: headersList,
      data: bodyContent,
    };

    let response = await axios.request(reqOptions);
    console.log('response.data fav toggle', response.data);

    dispatch({
      type: 'set',
      userDetails: response.data?.user,
    });
    vals?.getMyFavs();
  };

export const getMyFavs = (vals: any) => async (dispatch: any, state: any) => {
  try {
    let headersList = {
      Accept: '*/*',
      Authorization: `Bearer ${state()?.auth?.access_token}`,
    };

    let reqOptions = {
      url: `${baseURL}/favorites`,
      method: 'GET',
      headers: headersList,
    };

    let response = await axios.request(reqOptions);
    dispatch({
      type: 'set',
      favProducts: response.data?.data,
    });
    vals?.setLoading();
  } catch (err: any) {
    console.log('ERROR --> 2 ', err);
    console.error(err, 'getmyfavs');
  }
};

export const updateUserData =
  (vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state()?.auth?.access_token}`,
      };

      console.log('first', vals, state()?.auth?.access_token);

      let bodyContent = JSON.stringify({
        firstName: vals?.firstName,
        lastName: vals?.lastName,
        email: vals?.email,
        profileImageUrl: vals?.profileImageUrl,
      });

      let reqOptions = {
        url: `${baseURL}/update-user`,
        method: 'POST',
        headers: headersList,
        data: bodyContent,
      };

      let response = await axios.request(reqOptions);
      console.log('resposhjcd', response?.data);
      dispatch({
        type: 'set',
        userDetails: response.data?.user,
      });
      vals?.setLoading();
      vals?.navigation();
    } catch (err: any) {
      console.log('ERROR --> ', err);
      console.error(err, 'updateUserData');
    }
  };

export const toggleRecentView =
  (vals: any) => async (dispatch: any, state: any) => {
    console.log('response.data fav toggle called');
    let headersList = {
      Accept: '*/*',

      Authorization: `Bearer ${state()?.auth?.access_token}`,
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      productId: vals?.productId,
    });

    let reqOptions = {
      url: `${baseURL}/view/recent`,
      method: 'POST',
      headers: headersList,
      data: bodyContent,
    };

    let response = await axios.request(reqOptions);
    console.log('response.data fav toggle', response.data);

    dispatch({
      type: 'set',
      userDetails: response.data?.user,
    });
    vals?.getMyRecents();
  };


  
export const getMyRecents =(vals: any) => async (dispatch: any, state: any) => {
    try {
      let headersList = {
        Accept: '*/*',
        Authorization: `Bearer ${state()?.auth?.access_token}`,
      };

      let reqOptions = {
        url: `${baseURL}/recent`,
        method: 'GET',
        headers: headersList,
      };

      let response = await axios.request(reqOptions);
      dispatch({
        type: 'set',
        recentProducts: response.data?.data,
      });
      vals?.setLoading();
    } catch (err: any) {
      console.log(err.response.data);
      console.error(err, 'getMyRecents');
    }
  };

export const getMyProducts = vals => async (dispatch: any, state: any) => {
  try {
    const accessToken = state().auth.access_token;

    const resp = await axios.get(`${baseURL}/product/my`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    console.log('resp fjfj', resp?.data, accessToken);

    dispatch({
      type: 'set',
      myProducts: resp.data?.docs,
    });
    vals?.setLoading();
  } catch (err: any) {
    throw new Error('Errro.', err);
    vals?.setLoading();
  }
};

export const deleteProduct = async (productId: string) => {
  try {
    const accessToken = await AsyncStorage.getItem('access_token');
    const resp = await axios.delete(`${baseURL}/product/${productId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return resp.data; // You can return the response data if needed
  } catch (err) {
    throw new Error('Failed to delete the product. Please try again later.');
  }
};
