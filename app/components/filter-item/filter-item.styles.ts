import { colors, fonts } from '@poker-shots/theme'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'

export const styles = StyleSheet.create({
  FilterItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.grayBE,
    marginRight: 8,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ActiveFilter: {
    backgroundColor: colors.palette.blue2SK,
    borderColor: colors.palette.blueC67,
    borderWidth: 1
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.gre7A7,
    lineHeight: 16
  } as TextStyle,

  ActiveFilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blueC67,
    lineHeight: 16
  } as TextStyle
})
