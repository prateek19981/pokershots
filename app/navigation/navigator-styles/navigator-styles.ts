import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { Dimensions } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { FlexAlignType } from 'react-native'
import { BackgroundImage, color } from '@rneui/base'

export const TAB_BAR_TOURNEY_DETAILS_HEIGHT = 55
export const TAB_BAR_DEFAULT_HEIGHT = 46
const screenWidth = Dimensions.get('screen').width
const isWeb = Device.isWeb
export const makeTopTabBarScreenOptions = (
  colors: any,
  isDark: boolean,
  lazy = true,
  tabsVisibleInFirstView = 2,
  tabBarHeight = TAB_BAR_DEFAULT_HEIGHT,
  customOptions?: MaterialTopTabNavigationOptions
): MaterialTopTabNavigationOptions => {
  const MOBILE_SCREEN_OPTIONS = {
    lazy,
    tabBarIndicatorStyle: {
      backgroundColor: colors.tabBarActiveIndicatorColor,
      width: screenWidth / tabsVisibleInFirstView
    },
    tabBarActiveTintColor: colors.tabBarActiveTextColor,
    tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
    tabBarLabelStyle: {
      fontSize: 12,
      justifyContent: 'center',
      alignItems: 'center',
      width: screenWidth / tabsVisibleInFirstView
    },
    tabBarPressColor: colors.palette.transparent,
    tabBarBounces: true,
    tabBarScrollEnabled: true,
    tabBarItemStyle: {
      width: screenWidth / tabsVisibleInFirstView
    },
    tabBarStyle: {
      backgroundColor: colors.tabBarBackgroundColor,
      height: tabBarHeight,
      shadowColor: colors.palette.shadowColor,
      shadowOffset: {
        width: 0,
        height: 1
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 4.5
    },
    lazyPreloadDistance: 0,
    ...(customOptions || {})
  }
  if (!isWeb) {
    return MOBILE_SCREEN_OPTIONS
  }

  const WEB_SCREEN_OPTIONS = {
    ...MOBILE_SCREEN_OPTIONS,
    tabBarScrollEnabled: false,
    tabBarItemStyle: {
      width: 222,
      justifyContent: 'start'
    },
    tabBarIndicatorStyle: {
      backgroundColor: colors.tabBarActiveIndicatorColor,
      marginHorizontal: 32,
      width: 160
    }
  }

  return WEB_SCREEN_OPTIONS
}
