import { colors } from '@poker-shots/theme'
import { Dimensions, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '../../utils/device'

const screenWidth = Dimensions.get('screen').width

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1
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
    letterSpacing: 0.056
  } as TextStyle,

  TabBarLabelFocused: {
    lineHeight: 16,
    fontWeight: '800',
    color: colors.palette.blue04
  } as TextStyle,

  InitialLayout: {
    width: Device.screenWidth,
    height: 100
  }
})
