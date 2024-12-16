import { colors } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CardIcon: {
    width: 20,
    height: 30,
    borderRadius: 2,
    borderWidth: 0.6,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 4,
    shadowColor: colors.palette.grey19,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.greyEDE
  } as ViewStyle,

  BackCardIcon: {
    width: 20,
    height: 30,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 4,
    shadowColor: colors.palette.grey19,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute'
  } as ViewStyle,

  CardsContainer: {
    height: 30
  } as ViewStyle,

  OverlapCardHolderContainer: {
    flexDirection: 'row',
    height: 30,
    alignItems: 'center'
  } as ViewStyle,

  NoCardText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  secondRowCard: {
    alignSelf: 'flex-end'
  } as ViewStyle
})
