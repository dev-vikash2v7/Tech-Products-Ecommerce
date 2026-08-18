import {View, Text, SafeAreaView, Image, TouchableOpacity} from 'react-native';
import React, {FC, useState} from 'react';
import styles from './styles';
import {constants, imagePath, strings} from '../../../constants';
import {
  ButtonWithIcon,
  InputWithLabelAndIcon,
  LineDivider,
  TextButton,
} from '../../../Components';
import {
  moderateScale,
  scale,
  textScale,
  verticalScale,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import moment from 'moment';
import {widthToDp} from '../../../utils/responsive';
import {useDispatch, useSelector} from 'react-redux';
import {ReportUserAction} from '../../../redux/actions/ReportUserActions';
import {useNavigation} from '@react-navigation/native';
import {profilePic} from '../../../constants/constants';

interface ReportUserProps {
  navigation: any;
  route: any;
}
const ReportUser: FC<ReportUserProps> = ({navigation, route}) => {
  const {item} = route.params;
  const state: any = useSelector(state => state?.auth);
  const dispatch = useDispatch();
  const [otherText, setOtherText] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [loading, setLoading] = useState(false);

  // Renders
  function renderHeader() {
    return (
      <View>
        <ButtonWithIcon
          icon={imagePath.icArrowLeft}
          onPress={() => navigation.goBack()}
          buttonContainerStyle={styles.backArrow}
          label={strings.REPORT_USER}
          customLabelStyle={{paddingRight: scale(110)}}
        />
      </View>
    );
  }

  function renderStars() {
    const stars = [];

    for (let i = 0; i < 5; i++) {
      stars.push(
        <Image
          resizeMode="contain"
          key={i}
          source={imagePath.icStar}
          style={[styles.starsStyle, {marginTop: verticalScale(5)}]}
        />,
      );
    }

    return stars;
  }

  const years = Math.abs(
    moment(item?.reviewBy?.createdAt).diff(new Date(), 'years'),
  );
  const days = Math.abs(
    moment(item?.reviewBy?.createdAt).diff(new Date(), 'days'),
  );

  function renderProfileForReport() {
    return (
      <View style={styles.profileContainer}>
        {/* profile image */}
        <View style={styles.imageContainer}>
          <Image
            resizeMode="contain"
            source={{
              uri: item?.reviewBy?.profileImageUrl
                ? item?.reviewBy?.profileImageUrl
                : profilePic,
            }}
            style={styles.profileImage}
          />
        </View>
        {/* name */}
        <Text style={styles.nameOf}>
          {item?.reviewBy?.firstName} {item?.reviewBy?.lastName}
        </Text>
        {/* member since */}
        <Text
          style={[
            styles.memberSince,
            {
              width: widthToDp(100),
              textAlign: 'center',
            },
          ]}>
          Member Since{' '}
          {years > 0
            ? `${years > 1 ? `${years} Years` : `${years} Year`} `
            : `${days > 1 ? `${days} days` : `${days} day`}`}
        </Text>
        {/* stars and count */}
        <View style={styles.reviewCount}>
          {/* {renderStars()} */}
          {/* <Text style={styles.countStyle}>(320 reviews)</Text> */}
        </View>
      </View>
    );
  }

  const callReportUser = async () => {
    setLoading(true);
    dispatch(
      ReportUserAction({
        reportedTo: item?.reviewBy._id,
        reason: reportReason,
        setLoading: () => {
          setLoading(false);
        },
        navigate: () => {
          navigation.goBack();
        },
      }),
    );
  };

  const reportUser = [
    {
      id: '1',
      label: strings.UNRESPONSIVE_USER,
      value: 'UNRESPONSIVE_USER',
    },
    {
      id: '2',
      label: strings.INAPPROPRIATE_BEHAVIOUR,
      value: 'INAPPROPRIATE_BEHAVIOUR',
    },
    {
      id: '3',
      label: strings.POSSIBLE_SCAMMER,
      value: 'POSSIBLE_SCAMMER',
    },
    {
      id: '4',
      label: strings.OTHER,
      onPress: () => {
        console.log(
          'other called',
          state?.userDetails?._id,
          item?.reviewBy._id,
        );

        setOtherText(true);
      },
    },
  ];

  function renderReasonsForReporting() {
    return (
      <View style={styles.reportingReasonCont}>
        {reportUser.map((item, index) => {
          return (
            <TouchableOpacity
              // change background color of selected item
              style={{
                backgroundColor:
                  reportReason === item?.label ? colors.mainRed : colors.white,
              }}
              onPress={() => {
                if (strings.OTHER == item.label) {
                  item?.onPress();
                  setReportReason('');
                } else {
                  setOtherText(false);
                  setReportReason(item?.label);
                }
              }}>
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                {/* Title */}
                <Text
                  style={[
                    styles.labelTextStyle,
                    {
                      color:
                        reportReason === item?.label
                          ? colors.white
                          : colors.black,
                    },
                  ]}>
                  {item.label}
                </Text>

                {/* Arrow Icon */}
                {index === 0 || index === 1 || index === 2 ? null : (
                  <TouchableOpacity style={styles.arrowCont}>
                    <Image
                      resizeMode="contain"
                      source={imagePath.icRightArrow}
                      style={styles.arrowLeft}
                    />
                  </TouchableOpacity>
                )}
              </View>
              {index === 5 ? null : (
                <LineDivider lineStyle={{marginTop: verticalScale(18)}} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderProfileForReport()}
      {renderReasonsForReporting()}
      {otherText && (
        <View style={{}}>
          <InputWithLabelAndIcon
            keyboardType={'email-address'}
            marginTop={18}
            icon={imagePath.terms}
            placeholder={'Report reason'}
            value={reportReason}
            // errorMsg={emailError}
            onChangeText={(value: string) => {
              setReportReason(value);
            }}
          />
        </View>
      )}

      <TextButton
        label={'Report User'}
        buttonContainerStyle={{
          marginTop: verticalScale(40),
          height: moderateScale(50),
          marginHorizontal: scale(24),
          borderRadius: moderateScale(30),
          backgroundColor: colors.mainRed,
        }}
        labelStyle={{
          fontWeight: '800',
          fontSize: textScale(16),
          color: colors.white,
        }}
        loading={loading}
        onPress={callReportUser}
      />
    </SafeAreaView>
  );
};

export default ReportUser;
