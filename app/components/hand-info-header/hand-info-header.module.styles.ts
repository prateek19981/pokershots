import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { CARD_DIMENSIONS } from '../hand-listing-item/hand-listing.constants'

export const styles = StyleSheet.create({
  container: {
    gap: 16,
    backgroundColor: colors.palette.white,
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center'
  },
  cardHolder: {
    height: CARD_DIMENSIONS.cardHeight,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center'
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
  tableCardsContainer: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center'
  },
  GameTypeContainer: {
    flexDirection: 'row',
    gap: 4
  },
  gameTypeIcon: {
    height: 20,
    width: 20
  },
  Date: {
    fontSize: 12,
    color: colors.palette.black212
  },
  ZeroLabel: {
    fontSize: 12,
    color: colors.palette.black212
  },
  ProfitLabel: {
    fontSize: 12,
    color: colors.palette.green0F
  },
  LossLabel: {
    fontSize: 12,
    color: colors.palette.redD5
  },
  ActionButtons: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center'
  },
  HandPlayButton: {
    height: 24,
    width: 24
  },
  ReplayButtonIcon: {
    height: 24,
    width: 24,
    tintColor: colors.palette.blue100
  },
  IconStyle: {
    height: 25,
    width: 25
  },
  GroupedCoins: {
    width: 24,
    height: 24
  }
})