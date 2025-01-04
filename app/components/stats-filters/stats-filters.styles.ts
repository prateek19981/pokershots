import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingTop: 12
  } as ViewStyle,

  FilterButton: {
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',

    alignItems: 'center'
  } as ViewStyle,

  FilterButtonSelected: {
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor
  } as ViewStyle,

  FilterContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 0
  } as ViewStyle,

  ContentContainer: {
    marginHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle
})
