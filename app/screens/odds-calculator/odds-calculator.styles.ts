import { colors } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '../../components/screen-header/screen-header.styles'
import { Device } from '../../utils/device'

export const CARD_ASPECT_RATIO = 32 / 48
export const CARD_WIDTH = Device.isWeb ? 15 * Device.tableScale : 30 * Device.tableScale
export const CARD_HEIGHT = CARD_WIDTH / CARD_ASPECT_RATIO
const BOTTOM_CARDS_LAYOUT_HEIGHT =
  //    Cards layout height
  CARD_HEIGHT * 2 +
  Device.horizontalScale(2) * 20 +
  // padding between cards
  36 * Device.tableScale +
  // suit card select height
  CARD_HEIGHT

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  ContainerStyle: {
    backgroundColor: colors.palette.black00
  },

  SelectedCardContainer: {
    marginTop: 16,
    alignItems: 'center'
  } as ViewStyle,

  SelectedCardStyle: {
    width: 100,
    height: 150
  } as ViewStyle,

  NoCardText: {
    fontSize: 16,
    color: '#888'
  } as TextStyle,
  TableContainer: {
    width: Device.tableWidth,
    // height of table is decreased to fir the bottom cards below table
    height: Device.tableHeight - 70 * Device.tableScale,
    zIndex: 0
  },
  PopupMessageStyle: {
    top: Device.screenHeight / 2,
    alignSelf: 'center',
    alignItems: 'center'
  },
  ResetButtonContainer: {
    position: 'absolute',
    bottom: BOTTOM_CARDS_LAYOUT_HEIGHT,
    left: 20
  },

  TapImage: {
    width: Device.tableWidth / 2.5,
    height: 40 * Device.tableScale
  } as ImageStyle,

  Highlight: {
    zIndex: 6,
    position: 'absolute',
    top: Device.tableHeight / 1.8 + HEADER_HEIGHT,
    alignSelf: 'center'
  } as ViewStyle,

  TapCardContainer: {
    bottom: BOTTOM_CARDS_LAYOUT_HEIGHT,
    position: 'absolute',
    alignSelf: 'center'
  } as ViewStyle,

  BottomCardsContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    zIndex: 20
  } as ViewStyle,

  TapCardImage: {
    width: Device.tableWidth / 2,
    height: 40 * Device.tableScale
  } as ImageStyle,

  ResetText: {
    color: colors.palette.white,
    fontSize: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.palette.white,
    borderRadius: 16
  }
})
