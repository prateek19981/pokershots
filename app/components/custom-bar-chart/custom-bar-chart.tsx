import { Device } from '@baazi-games/rn-utils-device'
import React, { Fragment, useState } from 'react'
import { ActivityIndicator, ScrollView, Text, ViewStyle } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../theme'
import { ChartLegends } from './chart-legends'
import { BAR_WIDTH, CHART_BOTTOM_MARGIN, MAX_BAR_SPACING, MIN_BAR_SPACING, styles } from './custom-bar-chart.styles'
import { HorizontalGridLines } from './horizontal-grid-lines'
import { YAxisLabels } from './y-axis-labels'
import { CLASSIFY_NUMBERS } from '../performance-analysis/chart-section/chart-section.const'
import { classifyNumbers } from '../../utils/chart-section-utils'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { BAR_HEIGHT } from '../custom-horizontal-bar-chart/custom-horizontal-bar-chart.styles'
import Svg, { Line } from 'react-native-svg'
import { getIsWeb } from '@poker-shots/utils'

import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle
} from 'react-native-reanimated'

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
  average?: any
  chartName?: string
  isWinRateFilterSelected?: boolean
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
    isLoadingChart = false,
    average,
    chartName,
    isWinRateFilterSelected
  } = props

  const barCount = datasets?.[0]?.data?.length || 0
  const CHART_WIDTH = !getIsWeb()
    ? Math.max(chartWidth || Device.screenWidth - 70, barCount * BAR_WIDTH + (barCount - 1) * MIN_BAR_SPACING)
    : Math.max(chartWidth || (window.innerWidth - 300) / 2, barCount * BAR_WIDTH + (barCount - 1) * MIN_BAR_SPACING)
  const numberOfBars = datasets?.[0].data?.length

  const availableWidth = CHART_WIDTH - barCount * BAR_WIDTH
  const dynamicSpacing = Math.min(MAX_BAR_SPACING, Math.max(MIN_BAR_SPACING, availableWidth / barCount))

  const maxValue = Math.max(...(datasets?.[0]?.data || []), 0) || 1
  const minValue = Math.min(...(datasets?.[0]?.data || []), 0) || 1
  const usableHeightPercentage = ((chartHeight - CHART_BOTTOM_MARGIN) / chartHeight) * 100
  const classifyDataset = classifyNumbers(datasets?.[0]?.data)
  const averagePositionPositive = (average / maxValue) * usableHeightPercentage
  const averagePositionNegative = (average / minValue) * usableHeightPercentage
  const [selectedBar, setSelectedBar] = useState(0)
  const [toolTipPosition, setTooltipPosition] = useState<{ left: number; top: number } | null>(null)
  const topCalc =
    average >= 0
      ? chartHeight - (averagePositionPositive / 100) * chartHeight || 1 // For positive average
      : (averagePositionNegative / 100) * chartHeight || 1 // For negative average

  const scrollX = useSharedValue(0)
  const [scrollViewWidth, setScrollViewWidth] = useState(1)
  const [contentWidth, setContentWidth] = useState(1)
  const showCustomScrollIndicator = getIsWeb()

  const handlePress = (index, leftPosition, value, type) => {
    if (type === 'mixed') {
      setSelectedBar((prev) => (prev === index ? null : index))
      setTooltipPosition({ left: leftPosition + 10, top: value > 0 ? 80 : 105 })
    } else {
      setSelectedBar((prev) => (prev === index ? null : index))
      setTooltipPosition({ left: leftPosition, top: value > 0 ? 20 : 100 })
    }
  }

  /** Function to handle scroll function */
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event?.contentOffset?.x
    }
  })

  const indicatorWidth = scrollViewWidth * (scrollViewWidth / contentWidth)

  const animatedIndicatorStyle = useAnimatedStyle(() => {
    const maxScroll = contentWidth - scrollViewWidth
    const maxTranslate = scrollViewWidth - indicatorWidth
    const translateX =
      maxScroll > 0 ? (scrollX.value / maxScroll) * maxTranslate : 0

    return {
      transform: [{ translateX }]
    }
  })

  if (isLoadingChart)
    return (
      <View style={[styles.EmptyContainer, { height: chartHeight + 70 }]}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )

  if (!numberOfBars)
    return (
      <View style={[styles.EmptyContainer, { height: chartHeight + 70 }]}>
        <Text style={styles.NoDataText}>No Data Available for this filter</Text>
      </View>
    )

  return (
    <>
      <View style={[styles.FlexRow, { height: chartHeight + 25 }]}>
        {/* Static Y-Axis Labels */}
        <YAxisLabels {...props} classifyDataset={classifyDataset} />

        {/* Scrollable Chart */}
        <Animated.ScrollView
          horizontal
          contentContainerStyle={{ minWidth: CHART_WIDTH }}
          showsHorizontalScrollIndicator={!showCustomScrollIndicator}
          onLayout={(e) =>
            setScrollViewWidth(e.nativeEvent.layout.width)
          }
          onContentSizeChange={(w) => setContentWidth(w)}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          style={[
            customStyle,
            getIsWeb() &&
              ({
                scrollbarColor: 'rgba(218, 218, 218, 0.4) transparent',
                WebkitScrollbarColor: 'red transparent',
                WebkitScrollbarTrackColor: 'transparent'
              } as any)
          ]}
        >
          <View style={[styles.OverlayContainer, { width: CHART_WIDTH, position: 'relative' }, customChartStyle]}>
            {/* Vertical Grid Line */}
            <View style={styles.VerticalGridLine} />
            {/* Horizontal grid lines */}
            <HorizontalGridLines {...props} />
            {/* <Svg height="1" width={chartWidth} style={{ position: 'absolute', top: topCalc, height: '100%', width: '100%' }}>
              {chartName !== 'numOfOpponents' || isWinRateFilterSelected ? (
                <Line x1="0" y1="5" x2={CHART_WIDTH} y2="5" stroke={colors.palette.black80} strokeWidth="1" strokeDasharray="2,5" />
              ) : null}
            </Svg> */}
            {/* --removed average line */}
            {datasets?.[0].data?.map((value, index) => {
              const barHeight = `${
                (value >= 0 ? (value / maxValue) * usableHeightPercentage : (value / minValue) * usableHeightPercentage) / 2
              }%`
              const leftPosition = index * (BAR_WIDTH + dynamicSpacing)

              return (
                <Fragment key={index}>
                  {/* Rounded Vertical Bars */}
                  {classifyDataset === CLASSIFY_NUMBERS.mixed
                    ? (
                      <CustomTouchableOpacity
                        onPress={() => {
                          handlePress(index, leftPosition, value, 'mixed')
                        }}
                        style={[
                          value >= 0 ? styles.RoundedBarMixedPositive : styles.RoundedBarMixedNegative,
                          {
                            backgroundColor: customChartConfig?.barColor || colors.palette.blue176,
                            left: index * (BAR_WIDTH + dynamicSpacing),
                            width: customChartConfig?.barWidth || BAR_WIDTH,
                            height: barHeight,
                            top: value < 0 && chartHeight / 2,
                            bottom: value > 0 && getIsWeb() ? 135 : 25
                          }
                        ]}
                      />
                    )
                    : (
                      <CustomTouchableOpacity
                        onPress={() => handlePress(index, leftPosition, value, 'normal')}
                        style={[
                          value >= 0 ? styles.RoundedBarPositive : styles.RoundedBarNegative,
                          {
                            backgroundColor: customChartConfig?.barColor || colors.palette.blue176,
                            left: index * (BAR_WIDTH + dynamicSpacing),
                            width: customChartConfig?.barWidth || BAR_WIDTH,
                            height: `${
                              value >= 0 ? (value / maxValue) * usableHeightPercentage : (value / minValue) * usableHeightPercentage
                            }%`
                          }
                        ]}
                      />
                    )}

                  {/* X-Axis labels */}
                  <Text
                    style={[
                      styles.yAxisLabel,
                      {
                        color: customChartConfig?.labelColor || colors.palette.grey909,
                        left: index * (BAR_WIDTH + dynamicSpacing),
                        width: dynamicSpacing,
                        transform: [{ translateX: -dynamicSpacing / 2.4 + MIN_BAR_SPACING / 2 }]
                      }
                    ]}
                  >
                    {labels[index]} {/* Display the value or any label */}
                  </Text>
                  {selectedBar === index && toolTipPosition && (
                    <View
                      style={[
                        styles.tooltipContainer,
                        {
                          left: value < 0 ? toolTipPosition.left + 10 : toolTipPosition.left + 20,
                          top:
                            classifyDataset === CLASSIFY_NUMBERS.allNegative
                              ? toolTipPosition.top - 20
                              : classifyDataset === CLASSIFY_NUMBERS.mixed
                                ? value < 0
                                  ? toolTipPosition.top
                                  : toolTipPosition.top + 67
                                : usableHeightPercentage + value
                        }
                      ]}
                    >
                      <Text style={styles.tooltipText}>{value}</Text>
                    </View>
                  )}
                </Fragment>
              )
            })}
          </View>
        </Animated.ScrollView>
      </View>
      {showCustomScrollIndicator
        ? <View style={styles.scrollIndicatorContainer}>
          <View
            style={[
              styles.scrollIndicatorWrapper,
              { width: scrollViewWidth }
            ]}
          >
            <Animated.View
              style={[
                styles.scrollIndicator,
                { width: indicatorWidth },
                animatedIndicatorStyle
              ]}
            />
          </View>
        </View>
        : <></>}

      <ChartLegends {...props} />
    </>
  )
}
