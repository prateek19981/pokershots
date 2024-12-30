import { colors, fonts } from '@poker-shots/theme'
import { Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const PIE_SIZE = 100

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  Wrapper: {
    paddingHorizontal: 15,
    paddingVertical: 16
  } as ViewStyle,

  InfoIconContainer: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  InfoIconContainerHitSlop: {
    top: 20,
    left: 20,
    bottom: 20,
    right: 20
  } as Insets,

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

  PieContainer: {
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 100

  } as ViewStyle,

  VictoryPieContainer: {
    marginTop: 8,
    height: PIE_SIZE / 2,
    width: PIE_SIZE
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
  } as TextStyle,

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

  HandsPlayedText: {
    marginLeft: 16,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey4F
  } as TextStyle,

  HandsPlayedTextValue: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as TextStyle

})
