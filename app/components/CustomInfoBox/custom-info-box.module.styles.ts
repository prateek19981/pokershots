import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { relative } from 'path'
import { getShadowStyle } from '../custom-shadowed-view/custom-shadowed-view.styles'

const CARD_WIDTH = 20
const CARD_HEIGHT = 30

export const webStyles = StyleSheet.create({
  InfoBoxes: {
    flexDirection: 'row',
    width: '100%'
  },

  InnerContainer: {
    flexDirection: 'row',
    gap: 4
  },

  customBannerImageStyle: { width: 82, height: 82 },

  customBannerImageStyleWeb: { width: 68, height: 80 },
  customBannerImageStyleForSplashWeb: { width: 78, height: 72 },

  InfoView: {
    width: 160,
    height: 'auto',
    backgroundColor: colors.palette.white,
    elevation: 3,
    ...getShadowStyle(4)
  },
  InfoText: {
    fontFamily: fonts.medium,
    fontWeight: '500',
    fontSize: 12,
    color: colors.palette.black212,
    padding: 0,
    lineHeight: 18
  },
  column: {
    flex: 1,
    padding: 24
  },
  infoBoxesOverview: {
    display: 'flex',
    flexDirection: 'row',
    gap: 22,
    minHeight: 248
  },
  Value: {
    fontSize: 24,
    fontWeight: '800'
  } as ViewStyle,
  CardIcon: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2
  } as ViewStyle,
  Cards: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 'auto'
  } as ViewStyle,
  InfoBox: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 20
    // cursor: 'pointer'
  } as ViewStyle,
  Content: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  InfoBoxTitle: {
    fontSize: 14
  } as TextStyle,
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
  } as ImageStyle,
  InfoBoxColumn: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: 22
  } as ViewStyle,
  InfoBoxesContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    width: '100%'
  },
  InfoBoxOverview: {
    borderRadius: 16,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 8
    // cursor: 'pointer'
  } as ViewStyle as ViewStyle,
  svg: {
    marginTop: 'auto',
    marginRight: 'auto',
    position: 'relative',
    right: 27,
    top: 25
  }
})
