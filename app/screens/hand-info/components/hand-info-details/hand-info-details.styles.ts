import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@poker-shots/theme'
import { getIsWeb } from '@poker-shots/utils'

const HAND_HISTORY_LIST_PADDING_BOTTOM = 16
const IS_WEB = getIsWeb()

export const styles = StyleSheet.create({
  FullFlex: {
    backgroundColor: colors.palette.white,
    paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM,
    paddingHorizontal: 16,
    paddingTop: 8,
    maxHeight: IS_WEB ? '50vh' : 'unset'
  } as ViewStyle,

  FilterContainerBox: {
    paddingVertical: 0,
    paddingTop: 16,
    paddingBottom: 8,
    boxShadow: IS_WEB ? 'none' : undefined
  } as ViewStyle,

  RitIcon: {
    height: 20,
    width: 20
  } as ImageStyle,

  container: {
    alignItems: 'flex-end',
    marginTop: 8,
    marginBottom: 8
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8
  },
  pill: {
    borderWidth: 0.5,
    borderColor: colors.palette.brown432, // Dark brown border
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    alignItems: 'center',
    backgroundColor: colors.palette.yellowED
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.palette.brown432
  },
  value: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.palette.brown432
  },
  subtext: {
    color: colors.palette.grey373,
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 10
  },

  SceneContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  FilterContainer: {
    paddingLeft: 16
  } as ViewStyle,

  CardContainer: {
    marginLeft: 16,
    marginBottom: 14,
    marginRight: 15,
    marginTop: 10
  } as ViewStyle,

  ItemHeaderContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    height: 48,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  extendedItemHeaderContainer: { height: 64 },

  ItemBodyContainer: {
    padding: 16
  } as ViewStyle,

  DetailRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  } as ViewStyle,

  DetailRowLastItem: {
    marginBottom: 0
  } as ViewStyle,

  ActionTextContainer: {
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.black3F4,
    paddingHorizontal: 8,
    height: 16
  } as ViewStyle,

  ActionText: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  UserActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'flex-end',
    borderRadius: 4,
    backgroundColor: colors.palette.grey777,
    width: 48,
    height: 16
  } as ViewStyle,

  ItemHeaderText: {
    fontSize: 12,
    lineHeight: 12,
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    alignSelf: 'center',
    letterSpacing: 0.018
  } as TextStyle,

  SplashText: {
    position: 'absolute',
    right: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.red895,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.palette.yellowED,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.brown432,
    fontSize: 11
  } as TextStyle,

  SplashTextAmount: {
    fontFamily: fonts.bold
  } as TextStyle,

  UserActionText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  UsernameText: {
    fontSize: 12,
    marginTop: 4,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium
  } as TextStyle,

  ChipText: {
    fontSize: 12,
    marginTop: 4,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium,
    alignSelf: 'flex-end'
  } as TextStyle,

  EVChopBackgroundImage: {
    width: 360,
    height: 'auto'
  },

  EVStatsContainer: {
    paddingHorizontal: 10,
    position: 'relative',
    top: -10,
    minHeight: 32
  },

  EVHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    top: -10
  },

  EVValue: {
    color: colors.palette.greyBDB
  },

  EVHeading: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.green78
  } as TextStyle,

  EVBackground: {
    flexDirection: 'column',
    marginTop: 20,
    marginBottom: -4
  },

  EVContainer: {
    paddingBottom: 4,
    marginHorizontal: 8
  } as ImageStyle,

  EVUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8
  } as ViewStyle,

  EVStatsRow: {
    flexDirection: 'row',
    paddingBottom: 4
  } as ViewStyle,

  EVStatsText: {
    color: colors.palette.greyA6A,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsDivider: {
    color: colors.palette.grey646,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsBoldText: {
    color: colors.palette.grey909,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVDetailContainer: {
    marginHorizontal: 8,
    paddingTop: 4,
    borderBottomStartRadius: 8,
    borderBottomEndRadius: 8
  } as ViewStyle,

  EVPointText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.grey373,
    marginRight: 25
  } as TextStyle,

  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.redF27
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black212
  } as TextStyle,

  SummaryCardContainer: {
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
    borderRadius: 16,
    elevation: 0
  } as ViewStyle,

  UsernamePositionContainer: {
    alignItems: 'flex-start'
  } as ViewStyle,

  UserActionBetContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  OverLapCardContainer: {
    zIndex: -1,
    left: 0,
    alignItems: 'center'
  } as ViewStyle,

  DetailCard: {
    marginBottom: 16,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.1
  } as ViewStyle,

  DetailMainComponent: {
    padding: 0
  } as ViewStyle,

  PreflopHeaderContainer: {
    flexDirection: 'row',
    gap: 8
  } as ViewStyle,

  SplashDetailHeaderContainer: {
    borderColor: colors.palette.brown432,
    borderWidth: 0.5,
    backgroundColor: colors.palette.yellowED,
    borderRadius: 4,
    alignItems: 'center'
  } as ViewStyle,

  SplashType: {
    fontSize: 10,
    marginHorizontal: 8,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.brown432
  } as TextStyle,

  SplashAmount: {
    fontSize: 10,
    fontFamily: fonts.bold,
    lineHeight: 12,
    color: colors.palette.brown763
  } as TextStyle,

  TagsConatainer: {
    backgroundColor: colors.palette.grayF9
  } as ViewStyle,

  TagsParentContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingVertical: 8
  } as ViewStyle,

  TagsContainer: {
    marginVertical: 8,
    backgroundColor: colors.palette.grayF9
  } as ViewStyle
})
