import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const CHART_BOTTOM_MARGIN = 25
export const MAX_BAR_SPACING = 100 // Set a maximum value for spacing
export const MIN_BAR_SPACING = 50
export const BAR_WIDTH = 10

export const styles = StyleSheet.create({
  Flex: {
    flex: 1
  },
  HorizontalGridLine: {
    position: 'absolute',
    left: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey909,
    opacity: 0.4,
  },
})
