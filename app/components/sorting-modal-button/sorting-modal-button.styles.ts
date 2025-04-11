import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: 'rgb(246, 248, 255)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgb(4, 27, 103)',
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    color: 'rgb(4, 27, 103)'
  } as ViewStyle,

  ActiveContainer: {
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.blueC67,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6
  },

  ActiveButtontext: {
    color: colors.palette.blue67,
    fontWeight: '500'
  },

  ButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle
})
