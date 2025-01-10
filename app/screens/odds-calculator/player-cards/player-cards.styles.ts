import { colors } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '../../../utils/device'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'

export const NUMBER_OF_DEAL_CARDS = 2

export const styles = StyleSheet.create({
  CardsContainer: {
    position: 'absolute',
    top: Device.tableHeight / 2 + Device.tableShift / 2.6,
    left: Device.tableWidth / 2.36,
    alignItems: 'center',
    zIndex: 20
  },
  CardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: 1
  },
  Card: {
    width: '100%',
    height: '100%'
  },

  HighlightCard: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    marginHorizontal: 1
  },

  Flex: {
    flexDirection: 'row'
  },
  Center: {
    alignItems: 'center'
  },
  PlayerText: {
    position: 'absolute',
    top: CARD_HEIGHT,
    backgroundColor: colors.palette.grey33,
    fontSize: 11,
    color: colors.palette.greyF2,
    width: CARD_WIDTH * 2,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 1,
    borderRadius: 3,
    marginTop: 4
  },

  PlayerTextInner: {
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle,

  Percentage: {
    fontSize: 8,
    color: colors.palette.white
  } as TextStyle,

  PercentageContainer: {
    marginTop: Device.verticalScale(4)
  } as ViewStyle,

  StatContainer: {
    marginVertical: Device.verticalScale(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Device.horizontalScale(2.2),
    width: '100%'
  } as ViewStyle
})
