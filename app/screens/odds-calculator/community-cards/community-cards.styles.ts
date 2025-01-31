import { StyleSheet } from 'react-native'
import { colors } from '../../../theme/colors'
import { Device } from '../../../utils/device'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'
import { HEADER_HEIGHT } from '../../../components/screen-header/screen-header.styles'

export const NUMBER_OF_COMMUNITY_CARDS = 5

export const styles = StyleSheet.create({
  Card: {
    width: CARD_WIDTH + 2,
    height: CARD_HEIGHT + 2
  },
  CommunityCardsContainer: {
    position: 'absolute',
    // Android: top is descreased by 30 due to extra gaping due to safe area view
    top: Device.tableHeight / 2.6 + HEADER_HEIGHT,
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
