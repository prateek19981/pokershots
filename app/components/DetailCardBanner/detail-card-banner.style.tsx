import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  BannerContainer: {
    height: '100%',
    width: '100%',
    backgroundColor: colors.palette.orange215,
    borderRadius: 16,
    marginTop: 12
  } as ViewStyle,

  topArrowContainer: { flexDirection: 'row', gap: 16, justifyContent: 'center' },
  dotsView: {
    marginBottom: 8,
    justifyContent: 'flex-start',
    marginLeft: 16
  },

  tournamentTitle: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.palette.grey909
  },

  tournamentSubTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.palette.black212
  },

  bottomArrowContainer: { marginLeft: 0 },

  arrowContainer: {
    width: 16,
    height: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 10
  },

  leftArrow: {
    left: 8
  },

  rightArrow: {
    right: 8
  },
  bottomContainer: { flexDirection: 'row' },
  leftBottomContainer: { justifyContent: 'space-between' },
  rightBottomContainer: { marginLeft: 0 },
  bannerPaginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    zIndex: 1,
    marginLeft: 8
  },
  bannerPaginationDot: {
    width: 16,
    height: 2,
    borderRadius: 2
  },
  activeBannerPaginationDot: {
    backgroundColor: colors.palette.blue67 // Dark blue color for active dot
  },
  inactiveBannerPaginationDot: {
    backgroundColor: colors.palette.greyEDE // Light gray color for inactive dots
  },

  BannerContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  BannerDecoratorImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 100,
    height: '100%'
  } as ImageStyle,

  BannerContent: {
    padding: 16,
    flexDirection: 'column',
    alignItems: 'flex-start'
  } as ViewStyle,

  tournamentTitleContainer: {
    gap: 8
  },

  BannerButton: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.palette.black000,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 12,
    marginBottom: 16,
    marginTop: 8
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

  tournamentBannerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.palette.black212
  },

  BannerSubTitle: {
    color: colors.palette.grey909,
    fontSize: 10,
    fontWeight: '500'
  } as TextStyle,

  BannerImage: {
    height: 82,
    width: 115,
    marginRight: 16
  } as ImageStyle,

  tournamentBannerImage: {
    height: 112,
    width: 115
  } as ImageStyle,

  ButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.blue04,
    marginRight: 2,
    fontFamily: fonts.normal
  },
  tournamentPrizeContainer: {
    backgroundColor: '#0000000A', // Light grayish background like in image
    borderRadius: 24, // Pill shape
    paddingVertical: 6,
    marginTop: 4,
    marginBottom: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start'
  },
  tournamentWinLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.palette.blue67
  },
  tournamentPrizeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.palette.blue67
  },
  BestRankLabel: {
    fontSize: 12,
    color: colors.palette.black212,
    marginBottom: 8,
    fontWeight: '400'
  }
})
