import { colors, palette } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { CARD_HEIGHT, CARD_WIDTH } from '../../../screens/odds-calculator'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    zIndex: 20
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'center',
    justifyContent: 'center', // Align items horizontally
    width: CARD_WIDTH * 8 + Device.horizontalScale(5) * 10,
    height: CARD_HEIGHT * 2 + Device.horizontalScale(2) * 20,
    marginBottom: 12 * Device.tableScale
  },

  StaticCardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black212,
    paddingVertical: 5
  } as ViewStyle,

  StaticCards: {
    width: CARD_WIDTH + 4 * Device.tableScale,
    height: CARD_HEIGHT + 4 * Device.tableScale,
    borderWidth: 2,
    padding: 2,
    borderColor: palette.transparent,
    marginHorizontal: Device.horizontalScale(4),
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InnerCard: {
    width: '100%',
    height: '100%'
  } as ViewStyle,

  SelectedCard: {
    borderRadius: 4,
    borderWidth: 2,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.orange20,
    width: CARD_WIDTH + 4 * Device.tableScale,
    height: CARD_HEIGHT + 4 * Device.tableScale,
    marginHorizontal: Device.horizontalScale(4)
  } as ViewStyle,

  AllCardsLayout: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: Device.verticalScale(10)
  } as ViewStyle,

  RowStaticCardsContainer: {
    marginTop: Device.verticalScale(10),
    marginHorizontal: Device.horizontalScale(5),
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RowStaticCards: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT
  } as ViewStyle,

  TopCards: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Device.horizontalScale(40)
  } as ViewStyle,

  BottomCards: {
    width: '60%',
    marginTop: Device.verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HandImage: {
    width: Device.verticalScale(70),
    height: Device.verticalScale(70),
    position: 'absolute',
    bottom: 60,
    left: 130
  } as ImageStyle
})
