import { StyleSheet } from 'react-native'
import { colors } from '../../theme'

export const CHART_BOTTOM_MARGIN = 25
export const MIN_BAR_SPACING = 10 // Reduce spacing between bars
export const BAR_HEIGHT = 10 // Adjust the bar height

export const styles = StyleSheet.create({
  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  HorizontalGridLines: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: colors.palette.grey909,
    opacity: 0.3,
    top: BAR_HEIGHT / 2
  },
  BarWithLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Align bars and labels vertically
    justifyContent: 'space-between', // Ensure even spacing
    position: 'relative' // Allows precise label placement
  },
  BarStyle: {
    height: BAR_HEIGHT,
    borderRadius: 5
  },
  BarContainer: {
    flexDirection: 'row', // Bars side by side
    alignItems: 'flex-start',
    marginBottom: MIN_BAR_SPACING
  },
  Margin: {
    marginVertical: 8,
    marginHorizontal: 8,
    marginBottom: 8
  },
  EmptyContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  NoDataText: {
    color: colors.palette.grey909,
    fontSize: 12
  },
  DottedLine: {
    borderStyle: 'dotted',
    borderWidth: 1, // Thickness of the line
    opacity: 0.5,
    borderColor: colors.palette.grey021,
    width: 18
  },
  LegendColor: {
    height: 8,
    width: 8,
    borderRadius: 4
  },
  LegendTitle: {
    fontSize: 11,
    color: colors.palette.grey021,
    fontWeight: '600',
    marginLeft: 4
  },
  LegendContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    left: 0,
    marginTop: 10
  },
  ContentContainerStyle: {
    paddingBottom: 50,
    paddingTop: 50
  },
  ChartContainer: {
    flexDirection: 'column', // Arrange bars vertically
    paddingHorizontal: 10, // Add some horizontal padding
    marginVertical: 10 // Vertical margin for spacing
  },
  XAxisContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingHorizontal: 5 // Adjust to match bar width alignment
  },
  LabelContainer: {
    flex: 1, // Ensures even spacing for labels
    alignItems: 'center' // Center-align labels
  },
  LabelText: {
    fontSize: 12,
    color: colors.palette.gray
  }
})
