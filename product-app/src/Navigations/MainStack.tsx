import React from 'react';
import navigationStrings from '../constants/navigationStrings';

import * as Screens from '../Screens';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';
import ContactUs from '../Screens/Dashboard/Settings/Contactus';
import Feedback from '../Screens/Dashboard/Settings/Feedback';
import BoostProduct from '../Screens/Dashboard/Settings/BoostProduct';
import PayBoostListing from '../Screens/Dashboard/Home/PayBoostListing';
import TermsOfUse from '../Screens/Dashboard/Settings/TermsOfUse';
import PrivacyPolicy from '../Screens/Dashboard/Settings/PrivacyPolicy';
import SellerProfile from '../Screens/Dashboard/Profile/SellerProfile';

const Main = createNativeStackNavigator();

const MainStack = () => {
  const user: any = useSelector((state: any) => state?.auth?.userDetails);
  return (
    <Main.Navigator>
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.VERIFY_YOURSELF}
        component={Screens.VerifyYourself}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MAIN_LAYOUT}
        component={Screens.MainLayout}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SET_UP_STRIPE}
        component={Screens.SetUpStripe}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        CATEGORY_DETAILS
        name={navigationStrings.SELL_YOUR_ITEM}
        component={Screens.SellYourItem}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        CATEGORY_DETAILS
        name={navigationStrings.BOOST_YOUR_ITEM}
        component={Screens.BoostYourItem}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.ITEM_SUBMITTED}
        component={Screens.ItemSubmitted}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.NOTIFICATION}
        component={Screens.Notification}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.PRODUCT_DETAIL}
        component={Screens.ProductDetail}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.CATEGORY_DETAILS}
        component={Screens.CategoryDetails}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.ALL_CATEGORIES_PAGE}
        component={Screens.AllCategoriesPage}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.RECENTLY_VIEWED_ITEMS_PAGE}
        component={Screens.RecentlyViewedScreen}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.EDIT_PROFILE}
        component={Screens.EditProfile}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SELLER_PROFILE}
        component={SellerProfile}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SEARCH_FILTER_PAGE}
        component={Screens.SearchFilterPage}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SEND_MONEY}
        component={Screens.SendMoney}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.ORDER_ITEM}
        component={Screens.OrderItem}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_LISTINGS}
        component={Screens.MyListings}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_FAVORITES}
        component={Screens.MyFavorites}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SUPERCHARGED_LISTINGS}
        component={Screens.SuperchargeProductsScreen}
      />


      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_PURCHASES}
        component={Screens.MyPurchases}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_REVIEWS}
        component={Screens.MyReviews}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.REPORT_USER}
        component={Screens.ReportUser}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SPLASH_SCREEN_AFTER}
        component={Screens.SplashScreenAfter}
      />
        <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_TIER}
        component={Screens.TechoutTier}
      />
         <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MY_GUIDENCE}
        component={Screens.DeliveryGuildence}
      />
      
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.HELP}
        component={Screens.Help}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'BoostProduct'}
        component={BoostProduct}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'PayBoostListing'}
        component={PayBoostListing}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'ContactUs'}
        component={ContactUs}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'Feedback'}
        component={Feedback}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'TermsOfUse'}
        component={TermsOfUse}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={'PrivacyPolicy'}
        component={PrivacyPolicy}
      />

      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.MESSAGE_PLAYGROUND}
        component={Screens.MessagePlayground}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.ORDER_RECEIVED}
        component={Screens.OrderReceived}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.HAVE_AN_ISSUE}
        component={Screens.HaveAnIssue}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.EDIT_ITEM}
        component={Screens.EditItem}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.SELECT_DOCUMENT_TYPE}
        component={Screens.SelectDocumentType}
      />
      <Main.Screen
        options={{
          headerShown: false,
        }}
        name={navigationStrings.STRIPE_WEB_VIEW}
        component={Screens.StripeWebView}
      />
    </Main.Navigator>
  );
};

export default MainStack;
