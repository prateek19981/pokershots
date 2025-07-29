import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  handItemContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E,
    paddingVertical: 16
  },
  handDataContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1
  },
  handItemContainerFirst: {
    paddingTop: 0
  },
  handItemContainerLast: {
    borderBottomWidth: 0
  },
  handDataItem: {
    flex: 1
  },
  CardsView: {
    gap: 16
  },
  DoubleCardsView: {
    gap: 14
  },
  LossLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '400',
    color: colors.palette.redD5,
    marginTop: 2
  } as TextStyle,
  ProfitLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '400',
    color: colors.palette.green0F,
    marginTop: 2
  } as TextStyle,
  ZeroLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '400',
    color: colors.palette.black212,
    marginTop: 2
  } as TextStyle,
  gameTypeIcon: {
    width: 24,
    height: 24,
    marginRight: 4
  },
  GameTypeContainer: {
    flexDirection: 'row'
  },
  Date: {
    fontSize: 12,
    lineHeight: 13,
    fontWeight: '400',
    color: colors.palette.grey909
  } as TextStyle,
  HandPlayButton: {
    height: 32,
    borderRadius: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    flexDirection: 'row'
    // opacity: 0.5
  } as ViewStyle,
  ReplayButtonIcon: {
    width: 30,
    height: 30,
    tintColor: colors.palette.blue100
  } as ImageStyle,
  IconStyle: {
    height: 25,
    width: 25
  },
  ActionButtons: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center'
  },
  tableCardsContainer: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center'
  }
})