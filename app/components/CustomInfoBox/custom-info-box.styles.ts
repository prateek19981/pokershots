import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors } from '@poker-shots/theme'

const CARD_WIDTH = 20
const CARD_HEIGHT = 30

export const styles = StyleSheet.create({
  InfoBoxesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    gap: 14,
    marginTop: 16
  } as ViewStyle,

  row: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.palette.black00,
    marginRight: 4
  },

  InfoBoxes: {
    flexDirection: 'column'
  },

  InfoBox: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRadius: 16,
    padding: 16
  } as ViewStyle,

  Value: {
    fontSize: 24,
    fontWeight: '800'
  } as ViewStyle,

  InfoBoxTitle: {
    fontSize: 12
  } as TextStyle,

  Content: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardIcon: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2
  } as ViewStyle,

  Cards: {
    flexDirection: 'row',
    justifyContent: 'flex-start'
  } as ViewStyle,

  Chip: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    backgroundColor: colors.palette.white,
    color: colors.palette.black
  } as ViewStyle,

  ChipText: {
    fontSize: 9
  } as TextStyle,

  InfoBoxDecorator: {
    height: 20,
    width: 32
  } as ImageStyle
})
