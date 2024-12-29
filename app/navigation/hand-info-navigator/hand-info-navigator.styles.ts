import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { makeTopTabBarScreenOptions } from '../navigator-styles'
export const TAB_BAR_DEFAULT_HEIGHT = 46

export const styles = StyleSheet.create({
  TabBarLabelFocused: {
    fontFamily: fonts.medium,
    fontWeight: '600',
    color: colors.palette.blue04,
    fontSize: 14
  } as TextStyle,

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

  InitialLayout: { width: Device.screenWidth, height: 100 },

  ScreenContainer: { backgroundColor: colors.screenBackgroundColorLow }
})

export const getTopTabBarScreenOptions = (isDark: boolean, tabs, fonts) => {
  const baseWidthPerCharacter = 65 / 7
  const padding = 15

  const calculateIndicatorWidth = (routeName, baseWidthPerCharacter, padding) => routeName.length * baseWidthPerCharacter + padding

  return ({ route }) => {
    const indicatorWidth = calculateIndicatorWidth(route.name, baseWidthPerCharacter, padding)
    const commonOptions = makeTopTabBarScreenOptions(colors, isDark, false, 2)
    return {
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
        shadowColor: colors.palette.shadowColor,
        shadowOffset: {
          width: 0,
          height: 1
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 4.5
      }
    }
  }
}
