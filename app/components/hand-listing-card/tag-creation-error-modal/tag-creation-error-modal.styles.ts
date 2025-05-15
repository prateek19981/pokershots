import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (isDark: boolean) =>
  StyleSheet.create({
    ModalContainer: {
      flex: 1,
      backgroundColor: colors.palette.black05,
      justifyContent: 'flex-end',
      alignItems: 'center'
    },

    Backdrop: {
      ...StyleSheet.absoluteFillObject
    },

    ModalContent: {
      backgroundColor: isDark ? colors.palette.backgroundBlue : colors.palette.white,
      width: '100%',
      padding: 16,
      flexDirection: 'column',
      alignItems: 'center',
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16
    },

    ModalHeader: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
    },

    InfoContainer: {
      marginTop: isDark ? 0 : 16,
      flexDirection: 'column',
      alignItems: 'center',
      marginBottom: isDark ? 16 : 32
    },

    Heading: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      letterSpacing: 0.08,
      color: isDark ? colors.palette.white : colors.palette.grey373
    },

    SubHeadingContainer: {
      backgroundColor: colors.palette.black252,
      paddingVertical: 16,
      paddingHorizontal: 24,
      borderRadius: 16,
      marginTop: 16,
      width: '100%'
    },

    Subheading: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 21,
      letterSpacing: 0.07,
      color: isDark ? colors.palette.white : colors.palette.grey373,
      textAlign: isDark ? 'center' : 'left'
    },

    ButtonContainer: {
      flexDirection: 'row',
      gap: 16,
      marginBottom: 40
    },

    OkayButton: {
      backgroundColor: colors.palette.green0F,
      paddingVertical: 12,
      paddingHorizontal: 40,
      borderRadius: 8
    },

    OkayButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.palette.white
    },

    CancelButton: {
      flex: 1,
      backgroundColor: colors.palette.white,
      color: colors.palette.black,
      height: 48,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
      borderColor: colors.palette.blue67,
      borderRadius: 8,
      borderWidth: 1
    },

    RemoveButton: {
      flex: 1,
      backgroundColor: colors.palette.blue04,
      color: colors.palette.black,
      height: 48,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
      borderRadius: 8,
      borderWidth: 1
    },

    RemoveButtonText: {
      color: colors.palette.white
    },

    CancelButtonText: {
      color: colors.palette.blue04
    }
  })
