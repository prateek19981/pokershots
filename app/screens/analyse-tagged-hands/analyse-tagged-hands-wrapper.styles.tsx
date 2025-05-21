import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device, getIsWeb } from '@poker-shots/utils'
import { makeTopTabBarScreenOptions } from '../../../app/navigation/navigator-styles'
export const TAB_BAR_DEFAULT_HEIGHT = 46

export const styles = StyleSheet.create({
  TabBarLabelFocused: {
    fontFamily: fonts.semibold,
    fontWeight: '600',
    color: colors.palette.blue04,
    fontSize: 14
  } as TextStyle,

  WebEditIcon: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.palette.blue1D3,
    borderRadius: 20,
    marginRight: 32
  },

  WebEditIconText: {
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '500'
  },

  EditIcon: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.palette.blue1D3,
    borderRadius: 20
  },

  Container: {
    flex: 1,
    backgroundColor: colors.palette.grayF9,
    overflow: getIsWeb() ? 'hidden' : 'scroll'
  } as ViewStyle,

  TabBarViewStyle: {
    flexGrow: 1,
    width: Device.screenWidth / 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TabBarLabelNotFocused: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7
  } as TextStyle,

  InitialLayout: { width: Device.screenWidth, height: 100  },

  ScreenContainer: { backgroundColor: colors.screenBackgroundColorLow }
})

export const getTopTabBarScreenOptions = (isDark: boolean, tabs, fonts) => {
  const baseWidthPerCharacter = 16
  const padding = 15

  const calculateIndicatorWidth = (routeName, baseWidthPerCharacter, padding) => routeName.length * baseWidthPerCharacter + padding

  return ({ route }) => {
    const indicatorWidth = calculateIndicatorWidth(route.name, baseWidthPerCharacter, padding)
    const commonOptions = makeTopTabBarScreenOptions(colors, isDark, false, 2)
    const isWeb = getIsWeb()
    const MOBILE_SCREEN_OPTIONS = {
      ...commonOptions,
      tabBarIndicatorStyle: {
        backgroundColor: colors.tabBarActiveIndicatorColor,
        width: indicatorWidth,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        marginLeft: (Device.screenWidth / tabs.length - indicatorWidth) / 2
      },
      tabBarItemStyle: {
        width: Device.screenWidth / tabs.length
      },

      tabBarLabelStyle: {
        fontSize: 14,
        fontFamily: fonts.regular
      },
      tabBarStyle: {
        height: TAB_BAR_DEFAULT_HEIGHT,
        backgroundColor: colors.tabBarBackgroundColor,
        elevation: 4.5
      }
    }
    if (!isWeb) {
      return MOBILE_SCREEN_OPTIONS
    }

    const WEB_SCREEN_OPTIONS = {
      ...MOBILE_SCREEN_OPTIONS,
      tabBarScrollEnabled: false,
      tabBarItemStyle: {
        width: isWeb ? 180 : 222,
        justifyContent: 'start'
      },
      tabBarIndicatorStyle: {
        backgroundColor: colors.tabBarActiveIndicatorColor,
        marginHorizontal: 10,
        width: 160
      }
    }

    return WEB_SCREEN_OPTIONS
  }
}
