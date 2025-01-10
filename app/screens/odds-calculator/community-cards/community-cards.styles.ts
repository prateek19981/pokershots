import { StyleSheet } from 'react-native'
import { colors } from '../../../theme/colors'
import { Device } from '../../../utils/device'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'

export const NUMBER_OF_COMMUNITY_CARDS = 5

export const styles = StyleSheet.create({
  Card: {
    width: CARD_WIDTH + 2,
    height: CARD_HEIGHT + 2
  },
  CommunityCardsContainer: {
    position: 'absolute',
    // Android: top is descreased by 30 due to extra gaping due to safe area view
    top: Device.tableHeight / 2 + Device.tableShift / 4 - (Device.isAndroid ? 30 : 0) * Device.tableScale,
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    zIndex: 21
  },
  HighlightCard: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  },
  CardLabel: {
    textAlign: 'center',
    fontSize: 10,
    color: colors.palette.white,
    marginTop: 6 // Space between the card and the label
  }
})
