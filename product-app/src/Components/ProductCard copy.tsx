import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  StyleSheet,
  Image,
  View,
} from 'react-native';
import React, { useState } from 'react';
import {moderateScale, scale, verticalScale} from '../styles/responsiveSize';
import colors from '../styles/colors';
import {useSelector} from 'react-redux';
import {widthToDp} from '../utils/responsive';
import {addPoundSymbol} from '../utils/functions';

interface ProductCardProps {
  productImage: any;
  name: string;
  description: string;
  price: any;
  fromChat?: boolean;
  handleOfferAccept?: any;
  handleOfferReject?: any;
  setShowMakeOfferModal?: any;
  hideDesc?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  productImage,
  name,
  description,
  price,
  fromChat,
  handleOfferAccept,
  handleOfferReject,
  setShowMakeOfferModal,
  hideDesc,
}) => {

  const [isAcceptedClick , setIsAcceptedClick] = useState(false)
  const [isRejectedClick , setIsRejectedClick] = useState(false)

  const state = useSelector(state => state.auth);

  const callHandleOfferAccept = async () => {
    setIsAcceptedClick(true)
    handleOfferAccept(price);
    // set (true);
  };
  const callHandleOfferReject = async () => {
    setIsRejectedClick(true)
    handleOfferReject(price);
    // setOfferRejected(true);
  };

  console.log('AAAAAAAAAA offerAccepted ------------------ ' , state.currentChatRoom.offerAccepted)
  console.log('AAAAAAAAAA offerRejected ------------------ ' , state.currentChatRoom.offerRejected)


  
  return (
    <View
      style={[
        styles.productCardContainer,
        {
          height: fromChat ? moderateScale(120) : moderateScale(110),
        },
      ]}>
      <View style={styles.productHolder}>
        <Image
          resizeMode="contain"
          source={productImage}
          style={styles.productImageStyle}
        />
      </View>
      <View
        style={{
          flex: 1,
          marginHorizontal: scale(10),
          marginTop: verticalScale(10),
          width: '100%',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={[
              styles.nameStyle,
              {
                flexShrink: 1, // Allow the text to shrink if necessary
                maxWidth: '70%', // Set a maximum width to prevent overflow
              },
            ]}
            numberOfLines={2} // Limit the name to 2 lines
            ellipsizeMode="tail" // Add an ellipsis if the text is too long to fit in the container
          >
            {name}
          </Text>
          {price && price !== undefined && price !== 'undefined' ? (
            <Text
              style={[
                styles.priceStyle,
                {
                  marginBottom: 6,
                  marginRight: 12,
                },
              ]}>
              {addPoundSymbol(price)}
            </Text>
          ) : (
            <Text
              style={[
                styles.priceStyle,
                {
                  marginBottom: 6,
                  marginRight: 12,
                },
              ]}></Text>
          )}
        </View>

        {!hideDesc && (
          <Text
            numberOfLines={1}
            style={[
              styles.descriptionStyle,
              {
                width: '70%',
              },
            ]}>
            {description}
          </Text>
        )}



        {fromChat && (
          <View style={{flexDirection: 'column', marginTop: verticalScale(0)   , rowGap : 5 , justifyContent :'center' , marginBottom:5 , alignItems:'flex-end'}}>
            <>
              {state?.currentChatRoom?.offer ? (
                <>
                  {state?.currentChatRoom?.offerAccepted ? (

                    <TouchableOpacity
                      style={{
                        width: moderateScale(100),
                        height: moderateScale(30),
                        borderRadius: moderateScale(13),
                        backgroundColor: colors.mainRed,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginLeft: scale(10),
                      }}
                      
                      >
                      <Text style={{fontSize: scale(13), color: colors.white}}>
                        Accepted
                      </Text>
                    </TouchableOpacity>
                  ) : 
                  
                  (
                    <>
                      {state?.currentChatRoom?.product?.userId ==
                        state?.userDetails?._id && (


                        <TouchableOpacity
                          onPress={() => {
                            if(!isAcceptedClick)
                            callHandleOfferAccept();
                          }}
                          style={{
                            width: moderateScale(100),
                            height: moderateScale(30),
                            borderRadius: moderateScale(13),
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor: isAcceptedClick ? 'grey' : colors.mainRed,
                            opacity : isAcceptedClick ? 0.5 : 1,
                            marginLeft: scale(10),
                          }}
                          >
                          <Text
                            style={{fontSize: scale(13), color: isAcceptedClick ? colors.black : colors.white}}>
                            Accept offer
                          </Text>
                        </TouchableOpacity>
                      )}


                      {state?.currentChatRoom?.offerRejected ? (
                        <TouchableOpacity
                          style={{
                            width: moderateScale(100),
                            height: moderateScale(30),
                            borderRadius: moderateScale(13),
                            backgroundColor: colors.black,
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginLeft: scale(10),
                          }}
                          >
                          <Text
                            style={{fontSize: scale(13), color: colors.white}}>
                            Rejected
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        // buttin is disabled
                        <>
                          {state?.currentChatRoom?.product?.userId ==
                          state?.userDetails?._id ? (
                            <TouchableOpacity
                              onPress={() => {

                                if(!isRejectedClick)
                                   callHandleOfferReject();
                              }}
                              style={{
                                width: moderateScale(100),
                                height: moderateScale(30),
                                borderRadius: moderateScale(13),
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginLeft: scale(10),
                                backgroundColor: isRejectedClick ? 'grey' : colors.black,
                                opacity : isRejectedClick ? 0.5 : 1,
                              }}
                              
                              >
                              <Text
                                style={{
                                  fontSize: scale(13),
                                  color: colors.white,
                                }}>
                                Reject offer
                              </Text>
                            </TouchableOpacity>
                          ) : 
                          
                          
                          (
                            <TouchableOpacity
                              onPress={() => {
                                // callHandleOfferReject();
                              }}
                              style={{
                                width: moderateScale(100),
                                height: moderateScale(30),
                                borderRadius: moderateScale(13),
                                backgroundColor: colors.mainRed,
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginLeft: scale(0),
                              }}>
                              <Text
                                style={{
                                  fontSize: scale(13),
                                  color: colors.white,
                                }}>
                                offer made
                              </Text>


                            </TouchableOpacity>

                          )}
                        </>
                      )}
                    </>
                  )}
                </>
              ) :
              
              (
                <>
                  {state?.currentChatRoom?.product?.userId ==
                  state?.userDetails?._id ? (
                    <TouchableOpacity
                      onPress={() => {
                        // setShowMakeOfferModal();
                      }}
                      style={{
                        width: moderateScale(100),
                        height: moderateScale(30),
                        borderRadius: moderateScale(13),
                        backgroundColor: colors.mainRed,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontSize: scale(13), color: colors.white}}>
                        No offer yet
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        setShowMakeOfferModal();
                      }}
                      style={{
                        width: moderateScale(100),
                        height: moderateScale(30),
                        borderRadius: moderateScale(13),
                        backgroundColor: colors.mainRed,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontSize: scale(13), color: colors.white}}>
                        £ Make offer
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productCardContainer: {
    flexDirection: 'row',
    width: moderateScale(325),
    height: moderateScale(190),
    borderRadius: moderateScale(13),
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    alignSelf: 'center',
    marginTop: verticalScale(25),
  },
  productHolder: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(13),
    backgroundColor: colors.lightGrey,
    marginLeft: scale(16),
    marginTop: verticalScale(10),
  },
  productImageStyle: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: moderateScale(13),
  },
  nameStyle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: colors.black,
    marginLeft: scale(10)
  },
  descriptionStyle: {
    fontSize: scale(13),
    color: colors.textColor,
    textAlign: 'auto',
    paddingTop: verticalScale(4),
    marginLeft: scale(10)

  },
  priceStyle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: colors.black,
    marginTop: verticalScale(11),
  },
});

export default ProductCard;
