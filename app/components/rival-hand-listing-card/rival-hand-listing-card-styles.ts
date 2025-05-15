import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const windowHeight = Dimensions.get('window').height

export const makeStyles = (isDark: boolean, dynamicHeight = 0.6) =>
  StyleSheet.create({
    FlexContainerBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    GroupedCoins: {
      width: 24,
      height: 24
    },

    Container: {
      padding: 20,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      borderColor: isDark ? colors.palette.grey373 : colors.palette.whiteO1,
      borderWidth: 1,
      maxHeight: windowHeight * dynamicHeight
    } as ViewStyle,

    closeButton: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      border: 'none',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: 'pointer',
      padding: 0
    },

    ListContainer: {
      flex: 1
    },

    winnerItemBorderTop: {
      marginTop: 0
    },

    ModalInputFocused: {
      borderColor: isDark ? colors.palette.blue111 : colors.palette.blue67
    } as ViewStyle,

    FlexCardsContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: isDark ? 'center' : 'space-evenly'
    } as ViewStyle,

    NewTagContainerHeaderOpen: {
      justifyContent: 'flex-start'
    } as ViewStyle,

    NewTagContainerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginVertical: isDark ? 0 : 8,
      justifyContent: isDark ? 'center' : 'flex-start'
    } as ViewStyle,

    IconContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8
    },

    DateContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4
    },
    placeHolderStyles: {
      fontWeight: '500',
      fontSize: 14
    },
    IconStyle: {
      height: 20,
      width: 20
    },

    copyIcon: {
      width: 12,
      height: 20,
      color: colors.palette.gre7A7
    },

    touchableContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
    },
    CardsView: {
      alignItems: 'center',
      gap: 16
    } as ViewStyle,

    DoubleCardsView: {
      gap: 14
    } as ViewStyle,

    TripleCardsView: {
      gap: 20
    } as ViewStyle,

    AmountSectionIcon: {
      width: 24,
      height: 24
    } as ImageStyle,

    ReplayButtonIcon: {
      width: 20,
      height: 20
    } as ImageStyle,

    CustomStyles: {
      // borderWidth: 1,
      borderColor: colors.palette.black18,
      borderRadius: 16,
      backgroundColor: colors.palette.greyF2,
      marginBottom: 16,
      position: 'relative',
      right: 6
    } as ViewStyle,

    CopyIcon: {
      marginLeft: 4
    } as ViewStyle,

    HandId: {
      fontSize: 11,
      lineHeight: 13,
      fontWeight: '500',
      color: colors.palette.black212
    } as TextStyle,

    Date: {
      fontSize: 10,
      lineHeight: 13,
      fontWeight: '400',
      color: colors.palette.grey909
    } as TextStyle,

    DividerContainer: {
      overflow: 'hidden',
      height: 2,
      marginVertical: 16
    } as ViewStyle,

    DashedDivider: {
      borderStyle: 'dashed',
      borderWidth: 0.5,
      borderColor: colors.palette.greyD3D
    } as ViewStyle,

    Label: {
      fontWeight: '600',
      fontSize: 12,
      lineHeight: 14,
      color: colors.palette.grey373
    },

    GradientLine: {
      width: 0.5,
      height: 65
    } as ViewStyle,

    CardMargin: {} as ViewStyle,

    HandPlayButton: {
      height: 32,
      borderRadius: 8,
      borderColor: colors.palette.white,
      backgroundColor: colors.palette.blue100,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 4,
      flexDirection: 'row'
    } as ViewStyle,

    DisabledHandReplayStyle: {
      opacity: 0.5
    },

    ReplayText: {
      color: colors.palette.white,
      marginLeft: 4,
      fontSize: 12
    } as TextStyle,

    SplashText: {
      textAlign: 'center',
      color: colors.palette.brown432,
      fontSize: 10
    } as TextStyle,

    SplashTextAmount: {} as TextStyle,

    VerticalDivider: {
      height: 24,
      width: 1,
      borderRadius: 20,
      backgroundColor: colors.palette.greyE9E
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 16,
      backgroundColor: colors.palette.greyF2
    } as ViewStyle,

    ShadowLineBreak: {
      height: 1,
      width: '100%',
      borderRadius: 1,
      backgroundColor: colors.palette.greyF2,
      shadowOpacity: 0.1,
      marginTop: 16,
      shadowOffset: {
        width: 0,
        height: 1
      },
      elevation: 10
    } as ViewStyle,

    SplashContainer: {
      paddingHorizontal: 4,
      backgroundColor: colors.palette.yellowED,
      borderRadius: 4,
      borderWidth: 0.5,
      borderColor: colors.palette.brown432,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2
    } as ViewStyle,

    SplashAmount: {
      fontSize: 10,
      fontWeight: '700',
      color: colors.palette.brown763
    } as TextStyle,

    MainInfo: {
      padding: 16,
      elevation: 2
    } as ViewStyle,

    TagIcon: {
      height: 20,
      width: 20
    } as ImageStyle,

    ModalHeader: {
      flexDirection: 'row',
      justifyContent: isDark ? 'center' : 'flex-start',
      alignItems: 'center',
      gap: 4
    },

    ModalContainer: {
      justifyContent: 'flex-end'
    },
    ModalContentContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: isDark ? colors.palette.backgroundBlue : colors.palette.white,
      width: '100%'
    },

    ModalTitle: {
      fontSize: 16,
      fontWeight: '500',
      lineHeight: 21,
      color: colors.palette.black212
    },

    TagAndNewTagContainer: {
      backgroundColor: isDark ? colors.palette.black1A1 : colors.palette.transparent,
      borderRadius: isDark ? 16 : 0
    } as ViewStyle,

    TagsContainer: {
      flexDirection: 'row',
      gap: 8,
      flexWrap: 'wrap',
      backgroundColor: isDark ? colors.palette.black252 : colors.palette.white,
      padding: isDark ? 16 : 0,
      borderRadius: isDark ? 16 : 0
    },

    TagHolder: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      padding: 8,
      borderWidth: isDark ? 0 : 1,
      width: 'auto',
      color: colors.palette.grey909,
      borderColor: isDark ? colors.palette.transparent : colors.palette.greyE9E,
      backgroundColor: isDark ? colors.palette.backgroundBlue : colors.palette.white
    },

    TagText: {
      fontSize: 12,
      color: isDark ? colors.palette.grayBE : colors.palette.grey909
    },

    SelectedTagText: {
      fontSize: 12,
      fontWeight: isDark ? '400' : '500',
      color: isDark ? colors.palette.white : colors.palette.blue04
    },

    CrossIcon: {
      color: isDark ? colors.palette.white : colors.palette.blue04
    },

    TagHolderSelected: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
      backgroundColor: isDark ? colors.palette.transparent : colors.palette.blueF4,
      borderColor: isDark ? colors.palette.white : colors.palette.blue04,
      borderWidth: 1,
      height: 32,
      borderRadius: 8,
      paddingHorizontal: Device.horizontalScale(8)
    },

    NewTagContainer: {
      flexDirection: 'column',
      padding: isDark ? 16 : 0
    },

    NewTagHeading: {
      fontSize: 16,
      fontWeight: '500',
      color: isDark ? colors.palette.white : colors.palette.blue04,
      fontStyle: 'normal',
      lineHeight: 24
    },

    ModalInput: {
      borderWidth: 1,
      borderColor: isDark ? colors.palette.blue111 : colors.palette.greyCC,
      padding: 12,
      marginBottom: 8,
      borderRadius: 8,
      color: isDark ? colors.palette.white : colors.palette.blue04,
      marginTop: isDark ? 12 : 0,
      backgroundColor: isDark ? colors.palette.blue111 : colors.palette.transparent,
      fontSize: 14
    },

    ModalButtonContainer: {
      marginTop: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      paddingTop: isDark ? 0 : 8,
      paddingHorizontal: 16,
      paddingBottom: Device.insetBottom / 2 + 16
    },

    TagLengthText: {
      alignSelf: 'flex-end',
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 10
    },

    ModalButton: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.green0F : colors.palette.blue04,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      marginLeft: 12,
      height: 48,
      borderColor: colors.palette.blue04
    },

    disabledModalButton: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.green0F : colors.palette.greyE9E,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      marginLeft: 12,
      height: 48,
      opacity: isDark ? 0.6 : 1
    },

    EditModal: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black1A1 : colors.palette.white,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      height: 48,
      borderWidth: 1,
      color: isDark ? colors.palette.white : colors.palette.blue04,
      borderColor: isDark ? colors.palette.black1A1 : colors.palette.blue04
    },

    BtnCancel: {
      fontSize: 16,
      textAlign: 'center',
      color: isDark ? colors.palette.white : colors.palette.blue04,
      borderColor: isDark ? colors.palette.white : colors.palette.blue04
    },

    btnDelete: {
      color: colors.palette.white,
      fontSize: 16,
      textAlign: 'center'
    },

    ModalButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      textAlign: 'center'
    },
    disabledModalButtonText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 16,
      textAlign: 'center',
      fontWeight: '500'
    },
    winnersScrollView: {
      maxHeight: windowHeight * 0.5
    },
    winnerItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 20
      // borderWidth: 1,
      // borderColor: 'orange'
    },
    winnerItemBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.grayBD
    },
    winnerInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    winnerAvatarLarge: {
      width: 40,
      height: 40,
      borderRadius: 20,
      overflow: 'hidden'
    },
    winnerAvatarImage: {
      width: '100%',
      height: '100%'
    },
    winnerName: {
      fontSize: 14,
      lineHeight: 16,
      fontWeight: '500',
      color: colors.palette.black00
    },
    winnerAmountTitle: {
      fontSize: 12,
      color: '#5B5B5B',
      marginTop: 2,
      fontWeight: '400',
      lineHeight: 16
    },

    winnerAmount: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.palette.green036,
      lineHeight: 16,
      marginLeft: 3,
      marginTop: 3
    },

    winnerAmountContainer: {
      flexDirection: 'row'
    },

    winnerCards: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    ModalOverlay: {
      flex: 1,
      justifyContent: 'flex-end'
    },

    flashListContent: {
      flexGrow: 1,
      borderWidth: 1,
      borderColor: 'red'
    },

    SelectedCard: {
      borderWidth: 1,
      borderColor: colors.palette.black18,
      borderRadius: 16,
      backgroundColor: colors.palette.greyF2,
      marginBottom: 16,
      position: 'relative',
      right: 5
    } as ViewStyle
  })
