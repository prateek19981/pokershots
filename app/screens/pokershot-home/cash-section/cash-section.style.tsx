import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

// Styles
export const styles = StyleSheet.create({

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  },

  shimmerContainerStyles: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 20,
    backgroundColor: colors.palette.white,
    marginBottom: 20,
    padding: 16,
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 16
  },

  shimmerColStyles: {
    flexDirection: 'column',
    gap: 16
  },

  shimmerInnerContainer: {
    height: 87,
    width: Device.screenWidth / 2 - 32,
    borderRadius: 8
  }

})
