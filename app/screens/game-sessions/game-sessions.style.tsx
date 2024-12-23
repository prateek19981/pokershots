import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingVertical: 5
  },

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  },

  HandsContainer: {
    backgroundColor: colors.palette.white,
  },

  ItemSeperator: {
    height: Device.verticalScale(20)
  } as ViewStyle,


  ListComponent: {
    paddingHorizontal: Device.horizontalScale(10)
  } as ViewStyle,

  HeaderContainer: {
    alignItems: 'flex-start',
    paddingVertical: Device.verticalScale(15),
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
  } as TextStyle,

})
