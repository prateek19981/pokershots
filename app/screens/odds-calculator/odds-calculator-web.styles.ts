import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { Device } from '../../utils/device'

export const CARD_WIDTH = 27
export const CARD_HEIGHT = 41

export const webStyles = StyleSheet.create({
  WebContainer: {
    flex: 1,
    backgroundColor: colors.palette.black1616,
    flexDirection: 'column'
  },

  WebTableContainer: {
    width: Device.tableWidth,
    // height of table is decreased to fill the bottom cards below table
    height: 500,
    zIndex: 0,
    marginHorizontal: 'auto'
  },

  ResetButtonContainer: {
    position: 'absolute',
    bottom: 200,
    right: 32
  }
})
