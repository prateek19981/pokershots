import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1
  } as ViewStyle,

  HandInfoFooter: {
    backgroundColor: colors.palette.white,
    padding: 16,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: Device.insetBottom,
    shadowOpacity: 0.08
  } as ViewStyle,

  ReplayHandButtonContainer: {
    backgroundColor: colors.palette.lightblue
  } as ViewStyle,

  Button: {
    height: 40,
    width: 156,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.lightblue,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4
  } as ViewStyle,

  ReplayHandTitle: {
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    fontSize: 14
  } as TextStyle,

  AskBaaziTitle: {
    fontFamily: fonts.semibold,
    color: colors.palette.lightBlue,
    fontSize: 14
  } as TextStyle,

  BookmarkTag: {
    height: 20,
    width: 20
  }
})
