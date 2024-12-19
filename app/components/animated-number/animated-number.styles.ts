import { colors } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    overflow: 'hidden',
    justifyContent: 'center'
  } as ViewStyle,

  NumbersContainer: {
    overflow: 'hidden'
  } as ViewStyle,

  NumberText: {
    fontSize: 50,
    color: colors.inverseWhiteBlackColor,
    height: '100%'
  } as TextStyle,

  DecimalCommaText: {
    fontSize: 50,
    color: colors.inverseWhiteBlackColor,
    height: '100%',
    left: -2
  } as TextStyle

})
