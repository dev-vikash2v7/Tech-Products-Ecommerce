import {EventRegister} from 'react-native-event-listeners';
import OneSignal from 'react-native-onesignal';

const ONESIGNAL_APP_ID = 'c2c05f7e-9db1-46b4-8e0f-f789f2b1fffe';

export const initializeOneSignal = () => {
  // OneSignal Initialization
  OneSignal.setAppId(ONESIGNAL_APP_ID);

  // OneSignal.promptForPushNotificationsWithUserResponse(response => {});

  //Method for handling notifications received while app in foreground
  OneSignal.setNotificationWillShowInForegroundHandler(
    notificationReceivedEvent => {
      // console.log(
      //   'OneSignal: notification will show in foreground:',
      //   notificationReceivedEvent,
      // );
      let notification = notificationReceivedEvent.getNotification();
      // console.log('notification: ', notification);
      const data = notification.additionalData;
      // console.log('additionalData: ', data);
      // Complete with null means don't show a notification.
      notificationReceivedEvent.complete(notification);
    },
  );

  OneSignal.setNotificationOpenedHandler(notification => {
    EventRegister.emit('notfication', notification);
  });
};

export const setOneSignalExternalId = (id: string) => {
  OneSignal.setExternalUserId(id);
};
