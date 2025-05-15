import { colors } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '../../../components/screen-header/screen-header.styles'
import { Device } from '../../../utils/device'
import { CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'

export const NUMBER_OF_DEAL_CARDS = 2
export const PLAYER_WIN_PERCENT_GRADIENT = [colors.palette.grey33, colors.palette.black00]
export const styles = StyleSheet.create({
  CardsContainer: {
    position: 'absolute',
    top: Device.isWeb ? Device.tableHeight / 4.6 : Device.tableHeight / 2.4 + HEADER_HEIGHT,
    left: Device.isWeb ? null : Device.tableWidth / 2.36,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    zIndex: 20
  },
  WebCardsContainer: {
    position: 'absolute',
    top: Device.tableHeight / 4.6,
    alignSelf: 'center',
    justifyContent: 'center',
    zIndex: 20
  },
  CardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: 1.2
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
  PlayerTextContainer: {
    position: 'absolute',
    top: CARD_HEIGHT,
    backgroundColor: colors.palette.grey33,
    fontSize: 11,
    color: colors.palette.grey4B4B,
    width: CARD_WIDTH * 2,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 1,
    marginTop: 4,
    borderWidth: 1,
    borderColor: colors.palette.grey4B4B
  },

  PlayerTextInner: {
    fontSize: 10,
    color: colors.palette.white,
    paddingBottom: 1
  } as TextStyle,

  Percentage: {
    fontSize: 8,
    color: colors.palette.white
  } as TextStyle,

  PercentageBold: {
    fontWeight: '600',
    fontSize: 8,
    color: colors.palette.white
  } as TextStyle,

  PercentageContainer: {
    paddingTop: Device.verticalScale(2),
    paddingHorizontal: 2 * Device.tableScale,
    borderTopWidth: 1,
    borderColor: colors.palette.grey4B4B,
    // marginBottom: 10
    borderWidth: 1,
    borderColor: 'red'
  } as ViewStyle,

  StatContainer: {
    marginVertical: Device.verticalScale(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Device.horizontalScale(2.2),
    width: '100%'
  } as ViewStyle,

  Absolute: {
    position: 'absolute'
  }
})
