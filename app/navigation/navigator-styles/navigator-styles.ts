import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { Dimensions } from 'react-native'

export const TAB_BAR_TOURNEY_DETAILS_HEIGHT = 55
export const TAB_BAR_DEFAULT_HEIGHT = 46
const screenWidth = Dimensions.get('screen').width

export const makeTopTabBarScreenOptions = (
  colors: any,
  isDark: boolean,
  lazy = true,
  tabsVisibleInFirstView = 2,
  tabBarHeight = TAB_BAR_DEFAULT_HEIGHT,
  customOptions?: MaterialTopTabNavigationOptions
): MaterialTopTabNavigationOptions => ({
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
})
