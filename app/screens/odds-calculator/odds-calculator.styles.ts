import { colors } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '../../utils/device'

export const CARD_ASPECT_RATIO = 34 / 48
export const CARD_WIDTH = 30 * Device.tableScale
export const CARD_HEIGHT = CARD_WIDTH / CARD_ASPECT_RATIO

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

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
    top: Device.tableHeight + (Device.isAndroid ? 0 : 20) * Device.tableScale,
    left: 20
  },
  ResetText: {
    color: colors.palette.white,
    fontSize: 12,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.palette.white,
    borderRadius: 12
  }
})
