import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

const HAND_HISTORY_LIST_PADDING_BOTTOM = 16

export const makeStyles = (isRit: boolean) =>
  StyleSheet.create({
    FullFlex: {
      flexGrow: 1,
      backgroundColor: colors.screenBackgroundColorHigh,
      paddingTop: 16,
      paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM
    } as ViewStyle,

    SpaceStyle: {
      paddingHorizontal: 16
    } as ViewStyle,

    cardsContainer: { flexDirection: 'row', gap: 4 },

    Container: {
      flex: 1,
      backgroundColor: colors.palette.white,
      paddingBottom: Device.insetBottom
    } as ViewStyle,

    CardContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: colors.cardViewBackgroundColor,
      borderBottomWidth: 0.5,
      borderColor: colors.palette.greyD3D,
      borderRadius: 0,
      width: '100%',
      // Add these properties to create padding for the border
      borderBottomWidth: 0, // Remove the original border
      position: 'relative' // For positioning the pseudo-border
    } as ViewStyle,
    CardContainerBorder: {
      position: 'absolute',
      bottom: 0,
      left: 8, // 8px padding from left
      right: 8, // 8px padding from right
      height: 0.5, // Same as the original borderBottomWidth
      backgroundColor: colors.palette.greyD3D // Same as the original borderColor
    } as ViewStyle,

    CardContainerLastItem: {
      marginHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: colors.cardViewBackgroundColor,
      position: 'relative'
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8
    } as ViewStyle,

    BodyContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    } as ViewStyle,

    ActionTextContainer: {
      justifyContent: 'center',
      height: 16,
      borderRadius: 4,
      backgroundColor: colors.palette.black3F4,
      paddingHorizontal: 8
    } as ViewStyle,

    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    leftsection: {
      alignItems: 'center',
      marginRight: 16
    },
    rightsection: {
      alignItems: 'center',
      marginLeft: 16
    },
    amount: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.palette.black212,
      lineHeight: 14
    },
    label: {
      fontSize: 10,
      color: colors.palette.black212,
      marginTop: 4,
      fontWeight: '400',
      lineHeight: 14
    },

    RITTextContainer: {
      backgroundColor: colors.palette.grey777,
      paddingHorizontal: 4
    } as ViewStyle,

    AmountWinContainer: {
      alignItems: 'flex-end'
    } as ViewStyle,

    AmountTextContainer: {
      flexDirection: 'row'
    } as ViewStyle,

    HeaderText: {
      fontSize: 12,
      color: colors.inverseBlackWhiteColor,
      marginTop: 2,
      fontFamily: fonts.medium
    } as TextStyle,

    ActionText: {
      fontSize: 10,
      lineHeight: 15,
      color: colors.palette.white,
      fontFamily: fonts.regular,
      textAlign: 'center'
    } as TextStyle,

    AmountText: {
      fontSize: 11,
      color: colors.palette.green0F,
      fontFamily: fonts.medium
    } as TextStyle,

    AmountTextLoss: {
      color: colors.palette.redE85
    } as ViewStyle,

    BbInfoText: {
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 15,
      color: colors.palette.green0F
    } as TextStyle,

    BbInfoTextLoss: {
      color: colors.palette.redE85
    } as TextStyle,

    DashLineContainer: {
      position: 'absolute',
      bottom: 0,
      left: 4, // 8px padding from left
      right: 4, // 8px padding from right
      height: 0.5, // Same as the original borderBottomWidth
      backgroundColor: colors.palette.greyD3D
    } as ViewStyle,

    PositionText: {
      fontSize: 10,
      color: colors.palette.green04,
      fontFamily: fonts.medium,
      textAlign: 'center'
    } as TextStyle,

    Arrow: {
      marginLeft: 20
    } as ViewStyle,

    RITMainCard: {
      marginBottom: 1
    } as ViewStyle,

    RITCard: {
      marginTop: 0,
      marginBottom: 1
    } as ViewStyle,

    ArrowIcon: {
      color: colors.palette.grey9E
    } as ViewStyle,

    Icon: {
      paddingHorizontal: 2
    } as ViewStyle,

    EVBadge: {
      borderColor: colors.palette.orange32,
      borderWidth: 0.3,
      backgroundColor: colors.palette.orange04,
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-end',
      marginRight: 6
    } as ViewStyle,

    EVUsed: {
      color: colors.palette.redF27,
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 12,
      paddingVertical: 2,
      paddingHorizontal: 4
    } as TextStyle,

    card: {
      borderWidth: 0.5,
      borderColor: colors.palette.greyD3D,
      borderRadius: 8,
      padding: 8,
      backgroundColor: colors.palette.greyF2,
      marginVertical: 8
    },
    potRow: {
      gap: 8
    },
    innerContainer: {
      flex: 3,
      marginBottom: 8,
      marginTop: 8
    },

    leftContainer: { flexDirection: 'row', gap: 8 },
    extendedInnerContainer: {
      marginTop: 0
    },
    potTitle: {
      fontWeight: '400',
      fontSize: 12,
      color: colors.palette.black212
    },
    equity: {
      fontWeight: '400',
      fontSize: 12,
      color: colors.palette.black212,
      marginLeft: 4
    },
    note: {
      fontWeight: '400',
      fontSize: 12,
      color: colors.palette.black212
    },
    rightContainer: {
      flex: 1,
      alignItems: 'flex-end',
      justifyContent: 'center'
    },

    middleContainer: { flexDirection: 'row' },

    winningAmount: {
      fontWeight: '500',
      fontSize: 12,
      color: colors.palette.black212
    },

    SummaryCardHeader: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      height: isRit ? 68 : 48,
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    SummaryCardTitle: {
      alignSelf: 'center',
      fontSize: 12,
      lineHeight: 12,
      color: colors.palette.black212,
      fontFamily: fonts.semibold,
      letterSpacing: 0.018
    } as TextStyle,

    PositionTextContainer: {
      borderRadius: 4,
      height: 16,
      marginBottom: 4,
      justifyContent: 'center'
      // width: 48
    } as ViewStyle,

    OverviewHeaderCard: {
      zIndex: -1,
      alignSelf: 'flex-start',
      top: 8
    } as ViewStyle,

    OverviewPlayerCard: {
      zIndex: -1
    } as ViewStyle,

    SummaryMainContainer: {
      padding: 0,
      shadowColor: colors.palette.shadowColor,
      shadowOffset: {
        width: 0,
        height: 1
      },
      shadowOpacity: 0.1,
      elevation: 3
    } as ViewStyle,

    TotalPotContainer: {
      height: 44,
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomColor: colors.palette.greyD3D,
      alignItems: 'center',
      paddingHorizontal: 16
    } as ViewStyle,

    TotalPotText: {
      fontSize: 11,
      color: colors.palette.gre7A7,
      fontFamily: fonts.medium,
      letterSpacing: 0.017,
      textAlign: 'left'
    } as TextStyle,

    TotalPotValueContainer: {
      flexDirection: 'row',
      gap: 5
    } as ViewStyle,

    BombPotIcon: {
      height: 20,
      width: 20
    } as ImageStyle,

    SplashTagIcon: {
      width: 48,
      height: 16
    },

    EVTagIcon: {
      width: 87,
      height: 16
    },

    IcAdditionIcon: {
      width: 12,
      height: 12
    },

    TotalPotValue: {
      fontSize: 12,
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      letterSpacing: 0.018,
      textAlign: 'right',
      marginTop: 4
    } as TextStyle,

    SplashInfoContainer: {
      backgroundColor: colors.palette.grey95,
      flexDirection: 'row',
      paddingVertical: 10,
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12
    } as ViewStyle,

    SplashAmount: {
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.bold,
      color: colors.palette.yellow09
    } as TextStyle,

    SplashTextHeaderContainer: {} as ViewStyle,

    SplashTextHeader: {
      fontSize: 10,
      lineHeight: 14,
      borderColor: colors.palette.brown432,
      borderWidth: 0.5,
      backgroundColor: colors.palette.yellowED,
      borderRadius: 4,
      marginLeft: 8,
      paddingHorizontal: 4,
      alignItems: 'center',
      height: 15,
      textAlign: 'center',
      color: colors.palette.brown432
    } as TextStyle,

    SplashText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: colors.palette.yellow09
    } as TextStyle,

    SplashAmountLabel: {
      fontSize: 10,
      lineHeight: 14,
      textAlign: 'center',
      color: colors.palette.black212
    } as TextStyle,

    SplashAmountValue: {
      fontSize: 12,
      lineHeight: 14,
      textAlign: 'center',
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    } as TextStyle,

    AddIcon: {
      borderWidth: 1,
      borderRadius: 15,
      borderColor: colors.palette.gre7A7,
      marginHorizontal: 12,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    UserSplashContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    UserSplashAmountContainer: {
      alignItems: 'flex-start',
      alignSelf: 'flex-end'
    } as ViewStyle,

    ActionSplashContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
    } as ViewStyle,

    TagsParentContainer: {
      backgroundColor: colors.palette.grayF9,
      paddingVertical: 8
    } as ViewStyle,

    TagsConatainer: {
      backgroundColor: colors.palette.grayF9
    } as ViewStyle
  })
