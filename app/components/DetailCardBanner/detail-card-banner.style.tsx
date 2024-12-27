import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  BannerContainer: {
    height: 100,
    width: '100%',
    backgroundColor: colors.palette.orange215,
    borderRadius: 16,
    marginTop: 8
  } as ViewStyle,

  BannerContentContainer: {
    height: 100,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  BannerDecoratorImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 100,
    height: 50
  } as ImageStyle,

  BannerContent: {
    marginTop: 8,
    padding: 16,
    flexDirection: 'column',
    justifyContent: 'space-between'
  } as ViewStyle,

  bannerButton: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.palette.black000,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 12
  },

  navigate: {
    backgroundColor: colors.palette.white,
    height: 16,
    width: 16,
    borderRadius: 8,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BannerTitle: {
    color: colors.palette.black,
    fontSize: 16,
    fontWeight: 'bold'
  } as TextStyle,

  BannerSubTitle: {
    color: colors.palette.black,
    fontSize: 10,
    fontWeight: '500'
  } as TextStyle,

  BannerImage: {
    height: 100,
    width: 100,
    marginRight: 16
  } as ImageStyle
})
