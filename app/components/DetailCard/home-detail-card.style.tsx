import { Platform, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const makeStyles = (shadow) =>
  StyleSheet.create({
    detailsContainer: {
      flex: 1,
      gap: 8,
      justifyContent: 'space-between',
      backgroundColor: colors.palette.white,
      borderRadius: 16,
      marginHorizontal: 16,
      marginBottom: 16,
      padding: 16,
      paddingBottom: 24,
      // shadowColor: colors.palette.grey3E3,
      // shadowOffset: {
      //   width: 0,
      //   height: 10
      // },
      // shadowOpacity: 1,
      // shadowRadius: 6,
      ...Platform.select({
        ios: shadow
          ? {
              shadowColor: colors.palette.grey3E3,
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 1,
              shadowRadius: 6
            }
          : {},
        android: shadow
          ? {
              elevation: 10 // Fine-tune the elevation for desired shadow depth
            }
          : {}
      })
    } as ViewStyle,

    detailCardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    },

    TimePlayedContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end'
    },

    containerWithoutStyles: {
      width: Device.screenWidth,
      marginBottom: 0,
      marginHorizontal: 0,
      borderRadius: 0
    } as ViewStyle,

    TimePlayed: {
      fontSize: 26,
      fontWeight: '800'
    } as ViewStyle,

    TimePlayedSufix: {
      fontSize: 16,
      fontWeight: '500',
      paddingBottom: 3
    },

    ChildBox: {
      marginTop: 8
    } as ViewStyle
  })
