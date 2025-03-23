import { colors } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '../../components/screen-header/screen-header.styles'
import { Device } from '../../utils/device'
import { CARD_HEIGHT } from './odds-calculator.styles'

export const CARD_ASPECT_RATIO = 32 / 48
const BOTTOM_CARDS_LAYOUT_HEIGHT =
  //    Cards layout height
  CARD_HEIGHT +
  Device.horizontalScale(2) * 20 +
  // padding between cards
  36 * Device.tableScale +
  20

export const webStyles = StyleSheet.create({
  WebContainer: {
    flex: 1,
    backgroundColor: colors.palette.black1616,
    flexDirection: 'column'
  },

  WebTableContainer: {
    width: Device.tableWidth,
    // height of table is decreased to fill the bottom cards below table
    height: Device.tableHeight - 275 * Device.tableScale,
    zIndex: 0,
    marginHorizontal: 'auto'
  },

  ResetButtonContainer: {
    position: 'absolute',
    bottom: BOTTOM_CARDS_LAYOUT_HEIGHT,
    right: 32
  }
})
