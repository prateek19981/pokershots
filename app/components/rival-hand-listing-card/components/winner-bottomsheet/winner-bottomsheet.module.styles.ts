import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const windowHeight = Dimensions.get('window').height

export const makeStyles = (isDark: boolean, isWeb: boolean) =>
  StyleSheet.create({
    ModalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 4
    },

    ScrollInnerContainer: {
      padding: 20,
      paddingTop: 0
    },

    InnerContainer: {
      padding: 20,
      paddingBottom: 0
    },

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

    ShadowLineBreak: {
      height: 1,
      width: '100%',
      borderRadius: 1,
      backgroundColor: colors.palette.greyF2,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 4,
      shadowOffset: {
        width: 1,
        height: 1
      },
      elevation: 2,
      marginTop: 16
    } as ViewStyle,

    ModalContent: {
      width: 360,
      maxHeight: 322,
      flexDirection: 'column',
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: isDark ? colors.palette.backgroundBlue : colors.palette.white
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
    winnerItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 20
    },
    winnerItemBorder: {
      borderBottomWidth: 0.5,
      borderBottomColor: colors.palette.grayBD,
      shadowOpacity: 0.5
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
      alignItems: 'flex-end',
      marginRight: -15
    },
    ModalOverlay: {
      flex: 1,
      justifyContent: 'flex-end'
    },
    listContainer: {
      flex: 1,
      minHeight: windowHeight
    },
    flashListContent: {
      flexGrow: 1
    }
  })
