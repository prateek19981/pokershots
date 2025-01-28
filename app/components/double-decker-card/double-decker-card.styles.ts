import { colors } from '@poker-shots/theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CardViewContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2,
    padding: 1,
    justifyContent: 'flex-end',
    width: '100%',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  } as ViewStyle,

  MainInfoContainer: {
    backgroundColor: colors.palette.white,
    width: '100%',
    borderRadius: 16
  } as ViewStyle
})
