
import { colors } from '@poker-shots/theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 50,
    borderRightWidth: 50,
    borderBottomWidth: 100,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.blue04
  } as ViewStyle,

  TriangleDown: {
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  TriangleLeft: {
    transform: [{ rotate: '-90deg' }]
  } as ViewStyle,

  TriangleRight: {
    transform: [{ rotate: '90deg' }]
  } as ViewStyle
})
