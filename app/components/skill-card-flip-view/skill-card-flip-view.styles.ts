import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_ITEM_HEIGHT } from '../skill-card/skill-card.styles'
import { colors } from '@poker-shots/theme'

export const styles =  StyleSheet.create({
  FlipStatsContainer: {
    height: STATS_ITEM_HEIGHT,
    width: '100%'
  } as ViewStyle,

  VersusStatItemsParentContainer: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    paddingHorizontal: 12,
    overflow: 'hidden'
  } as ViewStyle,

  VersusStatReverseItemsParentContainer: {
    position: 'absolute',
    width: '100%'
  } as ViewStyle,

  VersusStatItemContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  VersusStatItemContainerReverse: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4
  } as ViewStyle,

  VersusStatItemContainerReverseInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4
  } as ViewStyle,

  VersusValueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  VersusData: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.palette.black212
  } as TextStyle,

  VersusDataPercent: {
    fontSize: 13,
    color: colors.palette.black00
  } as TextStyle,

  VersusStatsLabelBackground: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  VersusStatsLabel: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '300',
    color: colors.palette.black80
  } as TextStyle,

  VersusValueSelfContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  DividerContainer: {
    flexDirection: 'row',
    height: 1
  } as ViewStyle,

  DividerSelf: {
    flex: 1,
    backgroundColor: colors.palette.blue4AA16
  } as ViewStyle,

  DividerOpponent: {
    flex: 1,
    backgroundColor: colors.palette.redD5312
  } as ViewStyle,

  DividerGap: {
    width: 12
  } as ViewStyle,

  ProgressContainer: {
    flexDirection: 'row',
    height: 4
  } as ViewStyle,

  ContainerProgressOpponent: {
    flex: 1,
    backgroundColor: colors.palette.redD5312,
    height: 4
  } as ViewStyle,

  ProgressOpponent: {
    height: 4,
    backgroundColor: colors.palette.redE1B
  } as ViewStyle,

  ContainerProgressSelf: {
    flex: 1,
    backgroundColor: colors.palette.blue4AA16,
    height: 4,
    alignItems: 'flex-end'
  } as ViewStyle,

  ContainerProgressOnlySelf: {
    alignItems: 'flex-start'
  } as ViewStyle,

  ProgressSelf: {
    height: 4,
    backgroundColor: colors.palette.blue4A
  } as ViewStyle,

  InfoIconReverseLabel: {
    marginLeft: 3,
    marginTop: 0.75
  } as ViewStyle,

  LastContainer: {
    height: 36,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 8
  } as ViewStyle,

  LastContainerText: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.palette.black212
  } as TextStyle
})
