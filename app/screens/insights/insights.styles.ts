import { colors } from '@poker-shots/theme'
import { Dimensions, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const screenWidth = Dimensions.get('screen').width

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1
  },

  SearchIcon: {
    marginRight: 32
  },

  TabBarLabelContainer: {
    width: screenWidth / 2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TabBarLabel: {
    textAlign: 'center',
    color: colors.palette.gre7A7,
    lineHeight: 16,
    letterSpacing: 0.056,
    fontWeight: '600'
  } as TextStyle,

  TabBarLabelFocused: {
    lineHeight: 16,
    fontWeight: '900',
    color: colors.palette.blue04
  } as TextStyle,

  InitialLayout: {
    width: screenWidth,
    height: 100
  }
})
