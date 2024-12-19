import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const CHART_BOTTOM_MARGIN = 25
export const MAX_BAR_SPACING = 100 // Set a maximum value for spacing
export const MIN_BAR_SPACING = 50
export const BAR_WIDTH = 10

export const styles = StyleSheet.create({
  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  Margin: {
    marginVertical: 8,
    marginHorizontal: 8,
    marginBottom: 8
  },
  DottedLine: {
    borderStyle: 'dotted',
    borderBottomWidth: 1, // Thickness of the line
    borderColor: colors.palette.grey021,
    width: 18
  },
  LegendColor: {
    height: 2,
    width: 18,
    borderRadius: 2
  },
  LegendTitle: {
    fontSize: 11,
    color: colors.palette.grey021,
    fontWeight: '600',
    marginLeft: 4
  },


})
