import { Device } from '@baazi-games/rn-utils-device'
import React, { Fragment } from 'react'
import { ActivityIndicator, ScrollView, Text, ViewStyle } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../theme'
import { ChartLegends } from './chart-legends'
import { BAR_WIDTH, CHART_BOTTOM_MARGIN, MAX_BAR_SPACING, MIN_BAR_SPACING, styles } from './custom-bar-chart.styles'
import { HorizontalGridLines } from './horizontal-grid-lines'
import { YAxisLabels } from './y-axis-labels'

export interface LegendConfigInterface {
  title: string
  backgroundColor: string
  dottedLine?: boolean
}

interface CustomBarChartProps {
  datasets: any
  labels: string[]
  customChartConfig?: any
  chartWidth?: number
  chartHeight?: number
  customChartStyle?: any
  segments?: number
  yAxisLabel?: string
  yAxisSuffix?: string
  customStyle?: ViewStyle
  yAxisLabelStyle?: ViewStyle
  showLegends?: boolean
  legendConfig?: LegendConfigInterface[]
  isLoadingChart?: boolean
}

export const CustomBarChart = (props: CustomBarChartProps) => {
  const {
    customStyle,
    datasets,
    labels,
    chartWidth = 0,
    chartHeight = 220,
    customChartConfig = {},
    customChartStyle = {},
    isLoadingChart = false
  } = props

  const barCount = datasets?.[0]?.data?.length || 0
  const CHART_WIDTH = Math.max(chartWidth || Device.screenWidth - 70, barCount * BAR_WIDTH + (barCount - 1) * MIN_BAR_SPACING)
  const numberOfBars = datasets?.[0].data?.length

  const availableWidth = CHART_WIDTH - barCount * BAR_WIDTH
  // Calculate dynamic spacing
  const dynamicSpacing = Math.min(MAX_BAR_SPACING, Math.max(MIN_BAR_SPACING, availableWidth / (barCount)))

  const maxValue = Math.max(...(datasets?.[0]?.data || []), 0) || 1
  const usableHeightPercentage = ((chartHeight - CHART_BOTTOM_MARGIN) / chartHeight) * 100

  // 70 height is added extra for chart description message at the bottom
  if (isLoadingChart)
    return (
      <View style={[styles.EmptyContainer, { height: chartHeight + 70 }]}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )

  // 70 height is added extra for chart description message at the bottom
  if (!numberOfBars)
    return (
      // Extra (70) height added for bottom chart message area
      <View style={[styles.EmptyContainer, { height: chartHeight + 70 }]}>
        <Text style={styles.NoDataText}>No Data Available for this filter</Text>
      </View>
    )

  return (
    <>
      <View style={[styles.FlexRow, { height: chartHeight + 25 }]}>
        {/* Static Y-Axis Labels */}
        <YAxisLabels {...props} />

        {/* Scrollable Chart */}
        <ScrollView horizontal style={customStyle} contentContainerStyle={{ minWidth: CHART_WIDTH }} showsHorizontalScrollIndicator={true}>
          <View style={[styles.OverlayContainer, { width: CHART_WIDTH, position: 'relative'}, customChartStyle]}>
            {/* Vertical Grid Line */}
            <View style={styles.VerticalGridLine} />

            {/* Horizontal grid lines */}
            <HorizontalGridLines {...props} />
            {datasets?.[0].data?.map((value, index) => (
              <Fragment key={index}>
                {/* Rounded Vertical Bars */}
                <View
                  style={[
                    styles.RoundedBar,
                    {
                      backgroundColor: customChartConfig?.barColor || colors.palette.blue176,
                      left: index * (BAR_WIDTH + dynamicSpacing),
                      width: customChartConfig?.barWidth || BAR_WIDTH,
                      height: `${(value / maxValue) * usableHeightPercentage}%` // Adjusted height percentage
                    }
                  ]}
                />
                {/* X-Axis labels */}
                <Text
                  style={[
                    styles.yAxisLabel,
                    {
                      color: customChartConfig?.labelColor || colors.palette.grey909,
                      left: index * (BAR_WIDTH + dynamicSpacing),
                      width: dynamicSpacing,
                      transform: [{ translateX: -dynamicSpacing / 2.4 + MIN_BAR_SPACING / 2 }] // To center the label
                    }
                  ]}
                >
                  {labels[index]} {/* Display the value or any label */}
                </Text>
              </Fragment>
            ))}
          </View>
        </ScrollView>
      </View>

      <ChartLegends {...props} />
    </>
  )
}
