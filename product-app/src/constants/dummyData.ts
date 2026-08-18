import imagePath from './imagePath';
import strings from './lang';

const bannerImages = [
  {
    id: '1',
    imgBanner: imagePath.icSale,
  },
  {
    id: '2',
    imgBanner: imagePath.icSale,
  },
  {
    id: '3',
    imgBanner: imagePath.icSale,
  },
  {
    id: '4',
    imgBanner: imagePath.icSale,
  },
  {
    id: '5',
    imgBanner: imagePath.icSale,
  },
  {
    id: '6',
    imgBanner: imagePath.icSale,
  },
];

const categories = [
  {
    id: 1,
    name: strings.PHONES,
    icon: imagePath.icPhone,
  },
  {
    id: 2,
    name: strings.COMPUTERS,
    icon: imagePath.icComputer,
  },
  {
    id: 3,
    name: strings.GAMING,
    icon: imagePath.icGaming,
  },

  {
    id: 4,
    name: strings.TABLETS,
    icon: imagePath.icTablets,
  },
  {
    id: 5,
    name: strings.CONSOLES,
    icon: imagePath.icGaming,
  },
  {
    id: 6,
    name: strings.LAPTOPS,
    icon: imagePath.icComputer,
  },
  {
    id: 7,
    name: strings.CAMERAS,
    icon: imagePath.icPhone,
  },
];

const condition = [
  {
    id: 1,
    name: 'Brand New',
  },
  {
    id: 2,
    name: 'Lightly Used',
  },
  {
    id: 3,
    name: 'Heavily Used',
  },

  {
    id: 4,
    name: 'Broken/Not Working',
  },
  // {
  //   id: 5,
  //   name: strings.REFURBISHED,
  // },
];

const myFavorites = [
  {
    id: 1,
    name: strings.IPHONE,
    icon: imagePath.icIphone,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },
  {
    id: 2,
    name: strings.MACBOOK,
    icon: imagePath.icMacbook,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },
  {
    id: 3,
    name: strings.IMAC,
    icon: imagePath.icMacbook,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },

  {
    id: 4,
    name: strings.IPAD,
    icon: imagePath.icIphone,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },
  {
    id: 5,
    name: strings.MACBOOK_PRO,
    icon: imagePath.icMacbook,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },
  {
    id: 6,
    name: strings.MACBOOK_AIR,
    icon: imagePath.icMacbook,
    details: 'Apple iPhone 12 Pro Max 256GB ',
    price: '£1,099.00',
    urls: [
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
      'https://i.ibb.co/hYjK44F/anise-aroma-art-bazaar-277253.jpg',
    ],
  },
];

const History = [
  {
    id: 1,
    img: imagePath.icProduct1,
    name: 'Roller Rabbit',
    subTitle: 'Vado Odelle Dress',
    price: '£1,09.00',
    status: 'Send',
  },
  {
    id: 2,
    img: imagePath.icProduct2,
    name: 'Roller Rabbit',
    subTitle: 'Vado Odelle Dress',
    price: '£1,09.00',
    status: 'Send',
  },
  {
    id: 3,
    img: imagePath.icProduct1,
    name: 'Roller Rabbit',
    subTitle: 'Vado Odelle Dress',
    price: '£1,09.00',
    status: 'Send',
  },
  {
    id: 4,
    img: imagePath.icProduct2,
    name: 'Roller Rabbit',
    subTitle: 'Vado Odelle Dress',
    price: '£1,09.00',
    status: 'Send',
  },
  {
    id: 5,
    img: imagePath.icProduct1,
    name: 'Roller Rabbit',
    subTitle: 'Vado Odelle Dress',
    price: '£1,09.00',
    status: 'Send',
  },
];

const Reviews = [
  {
    id: 1,
    img: imagePath.icReview1,
    name: 'Wlliams Deo',
    date: '12/12/2020',
    review:
      'The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using.',
  },
  {
    id: 2,
    img: imagePath.icReview2,
    name: 'Selena Eva',
    date: '12/12/2020',
    review:
      'The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using.',
  },
  {
    id: 3,
    img: imagePath.icReview3,
    name: 'Hasan Mahmud',
    date: '12/12/2020',
    review:
      'The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using.',
  },
];

const Notifications = [
  {
    id: 1,
    img: imagePath.icNotificationImage1,
    name: 'Kristine Jones ',
    time: '2 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 2,
    img: imagePath.icNotificationImage2,
    name: 'Kay Hicks ',
    time: '6 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 3,
    img: imagePath.icNotificationImage1,
    name: 'Cheryl Moretti ',
    time: '7 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 4,
    img: imagePath.icNotificationImage2,
    name: 'Kristine Jones ',
    time: '1 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 5,
    img: imagePath.icNotificationImage1,
    name: 'Kristine Jones ',
    time: '9 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 6,
    img: imagePath.icNotificationImage2,
    name: 'Kristine Jones ',
    time: '2 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
  {
    id: 7,
    img: imagePath.icNotificationImage1,
    name: 'Kristine Jones ',
    time: '2 hours ago',
    notification:
      'It is a long established fact that a reader will be distracted by the readable content of a page.',
  },
];

const userChatsList = [
  {
    id: 1,
    name: 'Kristine',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 2,
    name: 'Kay Hicks',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 3,
    name: 'Chrely Moretti',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 4,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 5,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 6,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 7,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 8,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
  {
    id: 9,
    name: 'Jeen',
    img: imagePath.icProfile,
    lastMessage:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    time: '23 min',
    unreadCount: 2,
  },
];

export default {
  bannerImages,
  categories,
  myFavorites,
  History,
  Reviews,
  Notifications,
  userChatsList,
  condition,
};
