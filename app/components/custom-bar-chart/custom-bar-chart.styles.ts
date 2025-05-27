import { StyleSheet } from 'react-native'
import { colors } from '../../theme'
import { getIsWeb } from '@poker-shots/utils'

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
  EmptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 'auto'
  },
  NoDataText: {
    color: colors.palette.grey909,
    fontSize: 12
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
  OverlayContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: 'flex-end'
  },
  RoundedBarPositive: {
    position: 'absolute',
    bottom: 25,
    marginLeft: 25,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },
  RoundedBarMixedPositive: {
    position: 'absolute',
    bottom: 25,
    marginLeft: 25,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },
  RoundedBarMixedNegative: {
    position: 'absolute',
    marginLeft: 25,
    top: 0,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    transform: [{rotate: '180deg'}]
  },
  RoundedBarNegative: {
    position: 'absolute',
    top: 0,
    marginLeft: 25,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  LegendTitle: {
    fontSize: 11,
    color: colors.palette.grey021,
    fontWeight: '600',
    marginLeft: 4
  },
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
  VerticalGridLine: {
    position: 'absolute',
    left: 0, // Position it at the start of the chart
    top: 0,
    bottom: CHART_BOTTOM_MARGIN,
    width: 1, // Line thickness
    backgroundColor: colors.palette.greyE0 // Color of the line
  },
  Flex: {
    flex: 1
  },
  FlexRow: {
    flexDirection: 'row'
  },
  HorizontalGridLine: {
    position: 'absolute',
    left: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey909,
    opacity: 0.4
  },
  yAxisLabel: {
    position: 'absolute',
    bottom: 7, // Position above the bar, adjust based on your preference
    fontSize: 8,
    fontWeight: '400',
    textAlign: 'center'
  },
  tooltipContainer: {
    position: 'absolute',
    backgroundColor: '#D3D3D4',
    padding: 6,
    borderRadius: 6,
    top: 0,
    left: 0,
    transform: [{ translateX: -10 }, { translateY: -30 }],
    zIndex: 10,
    borderColor: colors.palette.grayBE,
    borderWidth: 0.5,
    shadowColor: 'rgba(0,0,0,0.08)',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.9,
    shadowRadius: 5
  },
  tooltipText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontWeight: 'bold'
  },
  averageLine: {
    borderTopWidth: 2, // Or any color you want for the average line
    position: 'absolute',
    borderStyle: 'dashed',
    borderTopColor: colors.palette.angry,
    borderRadius: 1
  },
  padding: {
    paddingVertical: 10
  },
  scrollIndicatorContainer: {
    alignSelf: 'flex-end'
  },
  scrollIndicatorWrapper: {
    height: 6,
    backgroundColor: colors.palette.greyFCC,
    borderRadius: 3,
    marginTop: 4,
    overflow: 'hidden'
  },
  scrollIndicator: {
    height: 6,
    backgroundColor: colors.palette.offWhite,
    borderRadius: 3
  }
})
