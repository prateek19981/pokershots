import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyBDB,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  ButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle
})
