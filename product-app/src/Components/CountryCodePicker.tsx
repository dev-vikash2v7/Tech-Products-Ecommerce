import React, { useState } from 'react'
import {
  Text,
  ScrollView,
} from 'react-native'
import CountryPicker,{CountryModalProvider , CountryCode} from 'react-native-country-picker-modal'
import colors from '../styles/colors'
import { scale } from '../styles/responsiveSize'

interface CountryCodePicker {
  phoneCode: string
  setPhoneCode(value: string): void
}


const CountryCodePicker = ({phoneCode  , setPhoneCode} : CountryCodePicker) => {
  // const [visible, setVisible] = useState<boolean>(false)
  const [countryCode, setCountryCode] = useState<CountryCode>('GB')

  const onSelect = (country : any) => {
    setPhoneCode(country.callingCode[0])
    setCountryCode(country.cca2)
  }

  return (

    <CountryModalProvider>
      <ScrollView contentContainerStyle={{
                justifyContent: 'center',
                alignItems: 'center',
                display:'flex',
                flexDirection:'row'
      }}>
       <CountryPicker
        {...{
          withFlag : true,
          withFlagButton : true ,
          countryCode : countryCode,
          withCallingCode : true ,
          withFilter : true ,
          withAlphaFilter : true ,
          withEmoji : true ,
          withCloseButton : true ,
          onSelect,
        }}
        containerButtonStyle = {{marginRight : 5}}
      />
        <Text style={{ 
          color: colors.black,
    marginLeft: scale(-13) ,
    marginRight : 0}}> +{phoneCode} </Text>

      </ScrollView>
    </CountryModalProvider>

  )
}

export default CountryCodePicker