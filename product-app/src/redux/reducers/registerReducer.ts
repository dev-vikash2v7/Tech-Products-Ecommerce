const initialState = {
  userDetails: [],
  chatsRooms: [],
  access_token: '',
  myProducts: [],
  products: [],
  currentChatRoom: [],
  currentChatRoomMessages: [],
  verificationData: [],
  isVerified: false,
  productByCategory: [],
  favProducts: [],
  recentProducts: [],
  myTransactions: [],
  myReviews: [],
  boostedProducts: [],
  chatUsersId: [],
  notifications: [],
};

const changeState = (state = initialState, action) => {
  const { type, ...rest } = action;

  switch (type) {
    case 'set':
      return { ...state, ...rest };

    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
      };

    default:
      return state;
  }
};

export default changeState;
