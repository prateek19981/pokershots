import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  BannerContainer: {
    backgroundColor: colors.palette.orange215,
    borderRadius: 16
  } as ViewStyle,
  customStyles: { marginLeft: -36 },

  megaSplashStyle: { paddingRight: 0 },

  BannerImageContainer: { justifyContent: 'flex-end', marginTop: 4 },
  BannerImageContainerRegular: { justifyContent: 'flex-end' },

  topArrowContainerForTournmament: { flexDirection: 'row', gap: 16, justifyContent: 'center' },
  topArrowContainerForRegular: { flexDirection: 'row', gap: 16, justifyContent: 'center', marginTop: 88 },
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
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.greyE9E,
    borderWidth: 0.5,
    elevation: 5,
    zIndex: 10
  },

  leftArrow: {
    left: 8
  },

  rightArrow: {
    right: 8
  },
  bottomContainer: { paddingRight: 0, marginRight: 0 },
  leftBottomContainer: { justifyContent: 'space-between' },
  rightBottomContainer: { marginRight: 16, marginLeft: 40, marginBottom: 0, paddingBottom: 0 },
  bannerPaginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    zIndex: 1,
    marginLeft: 8,
    marginRight: 16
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
    alignItems: 'center',
    borderRadius: 16
  } as ViewStyle,

  BannerContentContainerTournamentWeb: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    width: '100%'
  } as ViewStyle,

  BannerDecoratorImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 70,
    height: 32,
    borderTopRightRadius: 16
  } as ImageStyle,

  BannerContent: {
    paddingVertical: 12,
    paddingLeft: 16,
    flexDirection: 'column',
    alignItems: 'flex-start'
  } as ViewStyle,

  BannerContentWeb: {
    paddingTop: 8,
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingLeft: 16,
    paddingRight: 16
  },

  tournamentTitleContainer: {
    gap: 4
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
    marginBottom: 20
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
    fontSize: 20,
    fontWeight: '800',
    color: colors.palette.black212,
    lineHeight: 28
  },
  BannerSubTitle: {
    color: colors.palette.grey909,
    fontSize: 10,
    fontWeight: '500'
  } as TextStyle,

  BannerImage: {
    height: 96,
    width: 115,
    marginRight: 16
  } as ImageStyle,

  BannerImageWeb: {
    height: 113,
    width: 126,
    marginRight: 16
  } as ImageStyle,

  tournamentBannerImage: {
    height: 112,
    width: 115
  } as ImageStyle,

  tournamentBannerImageWeb: {
    height: 156,
    width: 124,
    marginRight: 16
  } as ImageStyle,

  ButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.blue04,
    marginRight: 2,
    fontFamily: fonts.normal
  },
  tournamentPrizeContainer: {
    backgroundColor: '#0000000A',
    borderRadius: 24,
    padding: 4,
    marginTop: 4,
    marginBottom: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start'
  },

  tournamentPrizeContainerWeb: {
    backgroundColor: '#0000000A',
    borderRadius: 24,
    padding: 4,
    marginTop: 4,
    paddingHorizontal: 8,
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
    marginBottom: 4,
    fontWeight: '400'
  }
})
