import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../theme/colors'
import { fonts } from '../../theme/fonts'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    height: '100%',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingVertical: 5,
    paddingLeft: 16
  } as ViewStyle,

  TagTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 7,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  TagText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle,

  PreflopGridContainer: {
    paddingLeft: 16,
    paddingTop: 16
  } as ViewStyle,

  PaddingRight: { paddingRight: 30 }
})
