import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  BannerContainer: {
    height: 100,
    width: '100%',
    backgroundColor: colors.palette.orange215,
    borderRadius: 16,
    marginTop: 12
  } as ViewStyle,

  BannerContentContainer: {
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  BannerDecoratorImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 100,
    height: 50
  } as ImageStyle,

  BannerContent: {
    padding: 16,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 8
  } as ViewStyle,

  BannerButton: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.palette.black000,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 12
  },

  Navigate: {
    backgroundColor: colors.palette.white,
    borderRadius: 32,
    height: 16,
    width: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },

  CheckoutIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Device.isAndroid ? -2 : 0,
    marginLeft: -2
  },

  BannerTitle: {
    color: colors.palette.black212,
    fontSize: 16,
    fontWeight: '700'
  } as TextStyle,

  BannerSubTitle: {
    color: colors.palette.grey909,
    fontSize: 10,
    fontWeight: '500'
  } as TextStyle,

  BannerImage: {
    height: 100,
    width: 100,
    marginRight: 16
  } as ImageStyle,

  ButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.blue04,
    marginRight: 2,
    fontFamily: fonts.normal
  }
})
