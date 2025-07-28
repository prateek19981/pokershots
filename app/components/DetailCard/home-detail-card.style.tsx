import { Platform, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const makeStyles = (shadow) =>
  StyleSheet.create({
    detailsContainer: {
      flex: 1,
      backgroundColor: colors.palette.white,
      borderRadius: 16,
      marginHorizontal: 16,
      marginBottom: 16,
      padding: 16,
      ...Platform.select({
        ios: shadow
          ? {
              shadowColor: colors.palette.grey3E3,
              shadowOffset: { width: 0, height: 0 },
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

    detailCardHeaderTitle: {
      color: colors.palette.gre7A7,
      fontWeight: '400',
      fontSize: 12
    },

    backIcon: {
      transform: [{ rotate: '180deg' }]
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

    topHand: { width: 82, height: 82 },

    megaSplash: { width: 78, height: 72 },

    TimePlayed: {
      fontSize: 24,
      fontWeight: '800'
    } as ViewStyle,

    TimePlayedSufix: {
      fontSize: 16,
      fontWeight: '600',
      paddingBottom: 3
    },

    toolTipContainerStyle: { width: 220, maxHeight: 147 },

    ChildBox: {
      marginTop: 8
    } as ViewStyle,
    customInfoBoxesContainerStyle: {
      display: 'flex',
      flexWrap: 'wrap',
      width: '100%'
    },
    bannerScrollView: {
      marginTop: 10
    },
    bannerScrollContainer: {
      paddingHorizontal: 0
    },
    bannerItem: {
      marginRight: 0,
      width: Device.screenWidth - 64
    }
  })
