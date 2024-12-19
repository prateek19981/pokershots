import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const TAB_WIDTH = 120
export const CAREER_TABS_HEIGHT = 46

export const styles = StyleSheet.create({

  Container: {
    flex: 1
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  ParentScrollContainer: {
    paddingBottom: (Device.insetBottom || 10) + 20
  } as ViewStyle,

  TabsContainer: {
    width: Device.screenWidth,
    height: CAREER_TABS_HEIGHT,
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEDE
  } as ViewStyle,

  TabsContentContainer: {
    paddingHorizontal: Device.horizontalScale(15)
  } as ViewStyle,

  Tab: {
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
    height: '100%'
  } as ViewStyle,

  TabTitle: {
    fontSize: 12,
    fontWeight: '300',
    textAlign: 'center',
    color: colors.palette.gre7A7
  } as TextStyle,

  TabTitleActive: {
    fontWeight: '600',
    color: colors.palette.blue04
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    backgroundColor: colors.palette.blue04,
    width: '100%',
    bottom: 0,
    position: 'absolute'
  } as ViewStyle,

  EmptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})