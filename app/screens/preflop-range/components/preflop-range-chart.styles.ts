import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from 'app/theme/fonts'

export const styles = StyleSheet.create({
  RowContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  CellContainer: {
    height: 32,
    width: 51,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1
  } as ViewStyle,

  CellText: {
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})
