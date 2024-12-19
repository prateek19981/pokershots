import { StyleSheet } from 'react-native'

export const CHART_BOTTOM_MARGIN = 25
export const MAX_BAR_SPACING = 100 // Set a maximum value for spacing
export const MIN_BAR_SPACING = 50
export const BAR_WIDTH = 10

export const styles = StyleSheet.create({
  YAxisLabel: {
    minWidth: 20,
    justifyContent: 'space-between',
    marginRight: 5,
    bottom: 20
  },
  YAxisLabelText: {
    position: 'absolute',
    fontSize: 9,
    fontWeight: '500'
  },
  
  yAxisLabel: {
    position: 'absolute',
    bottom: 7, // Position above the bar, adjust based on your preference
    fontSize: 8,
    fontWeight: '400',
    textAlign: 'center'
  }
})
