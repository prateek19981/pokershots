import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@poker-shots/utils'
import { colors, fonts } from '@poker-shots/theme'

const CARD_WIDTH = 26
const CARD_HEIGHT = 86 / 58 * CARD_WIDTH

export const ITEM_HEIGHT = 200

export const styles =  StyleSheet.create({
  ListContainer: {

  } as ViewStyle,

  FlashListContentContainer: {
    // paddingBottom: 30,
  } as ViewStyle,

  ListItemContainer: {
    marginVertical: 10,
    borderRadius: 16,
    height: ITEM_HEIGHT,
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  AmountBlindContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20
  } as ViewStyle,

  WinAmountContainer: {
    flex: 1,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 64
  } as ViewStyle,

  WinAmountText: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: colors.palette.green04,
    lineHeight: 22
  } as TextStyle,

  LossAmountText: {
    color: colors.palette.redAE
  } as TextStyle,

  LabelText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.grey92,
    lineHeight: 12,
    marginTop: 3
  } as TextStyle,

  BlindsContainer: {
    flex: 1,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 64
  } as ViewStyle,

  LabelTextCards: {
    marginBottom: 6
  } as TextStyle,

  BlindIconValueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BlindAmountText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 18,
    marginLeft: 4
  } as TextStyle,

  BlindIcon: {
    width: 20,
    height: 20
  } as ImageStyle,

  DateContainer: {
    width: 86,
    backgroundColor: colors.palette.blue04,
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    height: 20
  },
  Date: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular
  },

  HoleCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start'
  } as ViewStyle,

  cardIcon: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2
  } as ViewStyle,

  cardIconRitContainer: {
    flexDirection: 'column'
  } as ViewStyle,

  cardIconRIT: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  BlindsLabelText: {
    marginTop: 4
  },

  CardsContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 6
  } as ViewStyle,

  SelfCardsContainer: {
    flex: 1,
    flexDirection: 'column',
    paddingLeft: 10,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  CommunityCardsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  FlopContainer: {
    flex: 3,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  TurnContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  RiverContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 62,
    minHeight: 16,
    position: 'absolute',
    top: -6,
    left: 28,
    borderRadius: 4,
    overflow: 'hidden',
    elevation: 1000
  } as ViewStyle,

  ScoreContainer: {
    flex: 1,
    marginTop: 18
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginHorizontal: 16
  } as ViewStyle,

  ImageIcon: {
    width: 30,
    height: 30
  } as ImageStyle,

  ScoreTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginLeft: 7,
    color: colors.palette.blue04
  } as TextStyle,

  ScoreSubText: {
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  ShimmerPlaceholderContainer: {
    marginHorizontal: 16
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 32,
    marginVertical: 10,
    borderRadius: 16,
    height: ITEM_HEIGHT
  } as ViewStyle
})
