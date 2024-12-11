import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  FilterContainer: {
    width: 120,
    height: 36,
    borderWidth: 1,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue04
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4
  } as ViewStyle
})
