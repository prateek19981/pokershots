import { colors, palette } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { CARD_HEIGHT, CARD_WIDTH } from '../../../screens/odds-calculator'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingVertical: Device.verticalScale(10),
    zIndex: 20
  } as ViewStyle,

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
    width: Device.horizontalScale(20),
    height: Device.verticalScale(30),
    marginTop: -Device.verticalScale(2),
    marginHorizontal: Device.horizontalScale(8),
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
  } as ViewStyle
})
