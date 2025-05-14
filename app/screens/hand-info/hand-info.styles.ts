import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors, palette } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { getIsWeb } from '@poker-shots/utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1
  } as ViewStyle,
  ContainerWeb: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
    bottom: getIsWeb() ? 47 : 50,
    position: 'relative'
  } as ViewStyle,

  ContainerWebInBanner: {
    marginTop: 50
  },

  DisabledHandReplayStyle: {
    opacity: 0.5
  },

  HandInfoFooter: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 16 + Device.insetBottom / 2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: colors.palette.grey43,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,

    borderTopWidth: 1,
    borderColor: colors.palette.greyE9E,
    elevation: 8
  } as ViewStyle,

  ReplayHandButtonContainer: {
    backgroundColor: colors.palette.lightblue
  } as ViewStyle,

  Button: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginHorizontal: 8,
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

  BookMarkTagContainer: {
    padding: 6,
    backgroundColor: colors.palette.blue1D3,
    borderRadius: 20
  } as ViewStyle,

  BookmarkTag: {
    height: 20,
    width: 20
  } as ViewStyle,

  Chatbot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 300,
    height: 550,
    backgroundColor: palette.white,
    borderRadius: 10,
    shadowColor: palette.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999
  },
  ChatbotHandInfo: {
    position: 'absolute',
    bottom: -45,
    height: getIsWeb() ? 455 : 537
  }
})
