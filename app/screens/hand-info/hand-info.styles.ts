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
  },
  stickyHeader: {
    position: 'sticky',
    top: 0,
    backgroundColor: colors.palette.white,
    transition: 'z-index 0.3s ease-in-out',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE9E
  },
  HandInfoContainer: {
    gap: 12,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 32,
    paddingVertical: 16,
    height: '100%'
  },
  HandInfoDetailsContainer: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: colors.palette.white,
    overflow: 'hidden'
  },
  TagsParentContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingVertical: 8,
    borderRadius: 8
  } as ViewStyle,

  TagsConatainer: {
    backgroundColor: colors.palette.grayF9
  },
  HandInfoSummaryHeader: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    position: 'sticky',
    top: 0,
    borderColor: colors.palette.greyE9E,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 4,
    backgroundColor: colors.palette.white
  } as ViewStyle,
  CopyIconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4
  },
  HandId: {
    fontSize: 14,
    lineHeight: 13,
    fontWeight: '500',
    color: colors.palette.black212
  } as TextStyle,
  copyIcon: {
    width: 12,
    height: 20,
    color: colors.palette.gre7A7
  },
  sectionTitle: {
    fontSize: 14,
    lineHeight: 13,
    fontWeight: '500',
    color: colors.palette.grey646
  } as TextStyle,
  HandInfoContent: {
    position: 'relative',
    flex: 1
  } as ViewStyle,
  HandInfoDetailsContent: {
    position: 'relative',
    marginTop: 7,
    flex: 1,
    height: '70vh' as any
  } as ViewStyle,
  ExtendedHeader: {
    padding: 16,
    paddingBottom: 0
  },
  HandInfoSummaryContainer: {
    overflow: 'auto',
    flex: 1,
    height: '70vh' as any,
    scrollbarWidth: 'none'
  }
})
