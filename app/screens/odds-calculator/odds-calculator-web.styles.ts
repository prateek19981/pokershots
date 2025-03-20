import { colors } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '../../components/screen-header/screen-header.styles'
import { Device } from '../../utils/device'

export const webStyles = StyleSheet.create({
  WebContainer: {
    flex: 1,
    backgroundColor: colors.palette.black1616
  },

  WebTableContainer: {
    width: Device.tableWidth,
    // height of table is decreased to fill the bottom cards below table
    height: Device.tableHeight - Device.tableScale - 100,
    zIndex: 0,
    marginHorizontal: 'auto'
  }
})
