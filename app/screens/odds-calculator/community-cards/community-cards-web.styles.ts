import { StyleSheet } from 'react-native'
import { colors } from '../../../theme/colors'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator-web.styles'

export const NUMBER_OF_COMMUNITY_CARDS = 5

export const styles = StyleSheet.create({
  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    justifyContent: 'flex-end'
  },
  Absolute: {
    position: 'absolute'
  },
  CommunityCardsContainer: {
    position: 'absolute',
    top: 220,
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    zIndex: 0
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
