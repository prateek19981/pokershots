import { colors } from '@poker-shots/theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  StatsRowCardContainer: {
    borderRadius: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingVertical: 16
  } as ViewStyle,

  StatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginVertical: 16
  } as ViewStyle,

  StatsRowWinCardContainer: {
    marginTop: 16,
    flex: 1,
    borderRadius: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingVertical: 24,
    paddingHorizontal: 16
  } as ViewStyle
})
