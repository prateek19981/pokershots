import { colors, fonts } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { PIE_SIZE } from '../../game-stats/game-stats.styles'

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
  } as ViewStyle,

  StatsFantasyProgressBarContainer: {
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingVertical: 16,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-around',
    flex: 1
  } as ViewStyle,

  SVGContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: PIE_SIZE / 2,
    width: PIE_SIZE,
    overflow: 'hidden'
  },

  FantasyLabelContainer: {
    paddingLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    height: 100
  } as ViewStyle,

  LabelTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2
  } as ViewStyle,

  LabelColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6
  } as ViewStyle,

  LabelText: {
    textAlign: 'left',
    fontSize: 14,
    width: 112,
    fontFamily: fonts.medium,
    color: colors.palette.grey4F
  } as TextStyle,

  LabelTextValue: {
    width: 42,
    textAlign: 'right',
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as TextStyle,

  PieContainer: {
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 100
  } as ViewStyle,

  EnteringFantasyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  EnteringFantasyText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginRight: 3,
    color: colors.palette.grey4F
  } as TextStyle
})
