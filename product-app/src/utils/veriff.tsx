import VeriffSdk from '@veriff/react-native-sdk';
import colors from '../styles/colors';
import {imagePath} from '../constants';
import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource';
import useSnackbar from './useSnackbar';

const launchVeriffSDK = async (sessionURL: string) => {
  const {showError} = useSnackbar();
  try {
    var result = await VeriffSdk.launchVeriff({
      sessionUrl: sessionURL,
      branding: {
        // logo: resolveAssetSource(imagePath.icLogoA),
        logo: {
          source: resolveAssetSource(imagePath.icLogoA),
          style: {
            width: 100, // Set your desired width
            height: 100, // Set your desired height
          },
        },
        background: colors.white,
        onBackground: colors.black,
        onBackgroundSecondary: colors.mainRed,
        onBackgroundTertiary: colors.mainRed,
        primary: colors.mainRed,
        onPrimary: colors.white,
        secondary: colors.mainRed,
        onSecondary: colors.white,
        outline: colors.mainRed,
        cameraOverlay: colors.mainRed,
        onCameraOverlay: colors.white,
        error: colors.mainRed,
        success: colors.green,
        buttonRadius: 28,
        iOSFont: {
          regular: 'Font-Regular',
          medium: 'Font-Medium',
          bold: 'Font-Bold',
        },
        androidFont: {
          regular: 'font_regular',
          medium: 'font-medium',
          bold: 'font_bold',
        },
      },
    });

    var response: any = {};
    switch (result.status) {
      case VeriffSdk.statusDone:
        response.success = true;
        response.message = 'Verification complete';
        break;

      case VeriffSdk.statusCanceled:
        showError('Verification process cancelled');
        response.success = false;
        response.message = 'Verification process cancelled';
        break;
      case VeriffSdk.statusError:
        showError('Verification failed with error');
        response.success = false;
        response.message = 'Verification process failed';
        break;
    }

    return response;
  } catch (err) {
    console.error('There was a problem with the request:', err);
  }
};

export default launchVeriffSDK;
