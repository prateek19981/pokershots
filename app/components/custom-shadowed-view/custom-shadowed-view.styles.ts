import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ColorValue, ViewStyle } from 'react-native'

export const getShadowStyle = (elevation = 4, shadowColor: ColorValue = colors.shadowColor): ViewStyle => ({
  shadowColor,
  shadowOffset: {
    width: 0,
    height: 0
  },
  shadowOpacity: elevation / (Device.isAndroid ? 50 : 40),
  shadowRadius: elevation * (Device.isAndroid ? 6 : 2)
})
