import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.greyF2,
    shadowOffset: {
      width: 1,
      height: 1
    },

    shadowColor: colors.palette.grey1A,
    shadowRadius: 4,
    shadowOpacity: 0.2,
    width: '100%',
    zIndex: -999,
    marginBottom: 16
  } as ViewStyle,

  GameFormatContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 2,
    width: Device.horizontalScale(85),
    height: 20
  } as ViewStyle,

  RankIconStyle: {
    position: 'absolute',
    right: 0,
    top: -20
  } as ViewStyle,

  GameFormatText: {
    fontSize: 10,
    color: colors.palette.white,
    fontWeight: '500',
    textTransform: 'uppercase'
  } as TextStyle,

  TopContainer: {
    paddingVertical: Device.horizontalScale(10),
    paddingHorizontal: Device.horizontalScale(15),
    position: 'relative'
  } as ViewStyle,

  TopContainerGoldRank: {
    backgroundColor: colors.palette.yellowFBA9,
    borderColor: colors.palette.yellowFBA9
  } as ViewStyle,

  TopContainerSilverRank: {
    backgroundColor: colors.palette.greyE9E,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  TopContainerBronzeRank: {
    backgroundColor: colors.palette.redAE34,
    borderColor: colors.palette.redAE34
  } as ViewStyle,

  RankContainer: {
    flexDirection: 'row'
  },

  BottomContainer: {
    paddingVertical: Device.verticalScale(10),
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    borderRadius: 16,
    gap: 10,
    paddingHorizontal: Device.horizontalScale(15)
  } as ViewStyle,

  BottomContainerGoldRank: {
    borderColor: colors.palette.yellowF7
  } as ViewStyle,

  BottomContainerSilverRank: {
    borderColor: colors.palette.grayBE
  } as ViewStyle,

  BottomContainerBronzeRank: {
    borderColor: colors.palette.orange43
  } as ViewStyle,

  Line: {
    height: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.palette.gray,
    marginVertical: 10
  } as ViewStyle,

  TicketsIconContainer: {
    backgroundColor: colors.palette.gold32,
    padding: 4
  } as ViewStyle,

  TicketText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 14,
    color: colors.palette.orange
  } as ViewStyle,

  GameDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2
  } as ViewStyle,

  Icon: {
    width: 20,
    height: 20
  } as ImageStyle,

  Value: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 16
  } as TextStyle,

  DisplayText: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    fontWeight: '500',
    lineHeight: 16
  } as TextStyle,

  SessionDate: {
    fontSize: 12,
    color: colors.palette.gre7A7
  } as TextStyle,

  PnlContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 8
  } as ViewStyle,

  PnlContainerForCash: {
    gap: 16,
    marginTop: 8
  } as ViewStyle,

  topPnlContainerForCash: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  bottomPnlContainerForCash: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row'
  },

  AmountBlockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  } as ViewStyle,

  EvProfitContainer: {
    width: 134,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'flex-start',
    marginRight: 8
  },

  VpipBlockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: 134,
    justifyContent: 'flex-start',
    marginRight: 8
  } as ViewStyle,

  AmountSectionIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  AmountDetailsSection: {
    flexDirection: 'column'
  } as ViewStyle,
  AmountDetailTop: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AmountText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.palette.black212,
    lineHeight: 14
  } as TextStyle,

  BbText: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.palette.black80,
    lineHeight: 11
  } as TextStyle,

  GreenText: {
    color: colors.palette.green0F
  } as TextStyle,

  RedText: {
    color: colors.palette.redD5
  } as TextStyle,

  AmountTitleText: {
    fontSize: 9,
    fontWeight: '400',
    color: colors.palette.greyA6A,
    lineHeight: 9
  } as TextStyle,

  TournamentHeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle
})
