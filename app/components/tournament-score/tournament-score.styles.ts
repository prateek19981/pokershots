import { colors } from '@poker-shots/theme'
import { ImageStyle, TextStyle } from 'react-native'
import { StyleSheet, ViewStyle } from 'react-native'

export const TOURNAMENT_SCORE_HEIGHT = 100

export const styles = StyleSheet.create({
  PrizeContainer: {
    height: '50%',
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PrizeLabel: {
    fontSize: 13,
    color: colors.palette.grey92
  },
  PrizeImage: {
    width: 16,
    height: 16
  } as ImageStyle,

  Prize: {
    marginLeft: 6,
    fontSize: 14,
    color: colors.palette.black933
  } as TextStyle,

  PrizeTicket: {
    marginLeft: 3,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor
  },

  ListItemContainer: {
    width: 300,
    height: TOURNAMENT_SCORE_HEIGHT,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.cardViewBackgroundColor,
    marginLeft: 16,
    marginBottom: 10,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 16,
    flexDirection: 'row',
    alignContent: 'center'
  } as ViewStyle,

  RankContainer: {
    width: 58,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankImage: {
    width: 32,
    height: 32,
    marginBottom: 2
  } as ImageStyle,

  RankText: {
    fontSize: 24,
    color: colors.palette.blue04
  } as TextStyle,

  RankTextSmall: {
    fontSize: 24
  } as TextStyle,

  RankLabel: {
    fontSize: 10,
    color: colors.palette.blue04
  } as TextStyle,

  NameContainer: {
    flex: 1,
    paddingHorizontal: 10,
    alignContent: 'center',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
  } as ViewStyle,

  NameDateContainer: {
    height: '50%'
  } as ViewStyle,

  Divider: {
    width: '100%',
    height: 1,
    marginTop: 4,
    opacity: 0.06,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  TournamentName: {
    fontSize: 12,
    marginBottom: 4,
    color: colors.palette.black212
  } as TextStyle,

  Date: {
    marginTop: 1,
    fontSize: 10,
    color: colors.palette.grey909
  } as TextStyle
})