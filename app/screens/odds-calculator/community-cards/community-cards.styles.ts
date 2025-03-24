import { StyleSheet } from 'react-native'
import { colors } from '../../../theme/colors'
import { Device } from '../../../utils/device'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'
import { HEADER_HEIGHT } from '../../../components/screen-header/screen-header.styles'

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
    top: Device.isWeb ? Device.tableHeight / 4.4 : Device.tableHeight / 2.6 + HEADER_HEIGHT,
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
