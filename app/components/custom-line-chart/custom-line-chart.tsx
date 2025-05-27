import { colors, fonts } from '@poker-shots/theme'
import { Device, getIsWeb } from '@poker-shots/utils'
import React, { useEffect, useRef } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { LineChart } from 'react-native-chart-kit'
import { styles } from './custom-line-chart.styles'
import { ActivityIndicator } from 'react-native'
import { Svg, Line } from 'react-native-svg'
import Animated, { runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import { YAxisLabels } from '../custom-bar-chart/y-axis-labels'

const screenWidth = Device.screenWidth

interface Dataset {
  data: number[]
  color: (opacity?: number) => string
  strokeWidth: number
}

interface CustomLineChartProps {
  datasets: Dataset[]
  labels: string[]
  withShadow: boolean
  chartWidth?: number
  chartHeight?: number
  yAxisSuffix?: string
  yAxisPrefix?: string
  customChartStyle?: any
  customChartConfig?: any
  yAxisLabel?: string
  xTitle?: string
  yTitle?: string
  sessionCount?: number
  isLoading?: boolean
  customHeader?: () => React.JSX.Element
  average?: number
  isEvChartData?: boolean
  isExpanded?: boolean
  YAxisLabels: string[] // Changed from number[] to string[]
}

const defaultChartConfig = {
  backgroundColor: colors.palette.grayF9,
  backgroundGradientFrom: colors.palette.grayF9,
  backgroundGradientTo: colors.palette.grayF9,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 0.4) => `rgba(0, 0, 0, ${opacity})`,
  propsForLabels: {
    fontSize: 8
  },
  propsForBackgroundLines: {
    stroke: colors.palette.greyE0, // Color for grid lines
    strokeWidth: 1, // Line thickness
    strokeDasharray: '' // Solid horizontal lines (use '4 4' for dashed)
  },
  propsForDots: {
    r: '2.5', // Adjust this to make dots smaller (e.g., '4' for larger dots)
    stroke: colors.palette.white,
    strokeWidth: 1
  },
  propsForLabels: {
    fontFamily: fonts.regular,
    fontSize: 8
  },
  fillShadowGradientOpacity: 0.05, // Opacity for the shaded area
  fillShadowGradientFrom: colors.palette.blue04, // Start color of the shaded area
  fillShadowGradientTo: colors.palette.white00
}

// Helper function to safely parse string to number, with fallback
const parseNumericValue = (value: string | number): number => {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    // Remove common non-numeric characters and parse
    const cleanValue = value.replace(/[^-+0-9.]/g, '')
    const parsed = parseFloat(cleanValue)
    return isNaN(parsed) ? 0 : parsed
  }
  return 0
}

const decorator = (chartWidth: number, chartHeight: number, datasets: any[], average: number, YAxisLabels: string[]) => () => {
  // Convert string labels to numbers for calculation
  const numericLabels = YAxisLabels.map(parseNumericValue)
  const minY = Math.min(...numericLabels)
  const maxY = Math.max(...numericLabels)

  let yPosition = 0
  if (average > 10) {
    yPosition = ((maxY - average) / (maxY - minY)) * chartHeight + 15
  } else {
    yPosition = ((maxY - average) / (maxY - minY)) * chartHeight - 12
  }

  return (
    <Svg height="100%" width="100%">
      <Line x1="60" y1={yPosition} x2={chartWidth} y2={yPosition} stroke={colors.palette.black80} strokeDasharray="6 6" strokeWidth="1" />
    </Svg>
  )
}

function* yLabel(YAxisLabels: string[]) {
  yield* YAxisLabels
}

export const CustomLineChart = (props: CustomLineChartProps) => {
  const {
    chartWidth = screenWidth,
    datasets = [],
    labels = [],
    withShadow = false,
    yAxisSuffix = '',
    yAxisPrefix = '',
    customChartStyle = {},
    xTitle = '',
    yTitle = '',
    sessionCount = 0,
    isLoading = false,
    customHeader = null,
    average = 0,
    isExpanded = false,
    isEvChartData = false,
    customChartConfig = defaultChartConfig,
    chartHeight = 220,
    yAxisLabel = '',
    YAxisLabels = []
  } = props

  const chartConfig = isEvChartData
    ? {
        ...customChartConfig,
        propsForDots: {
          r: '0', // Adjust this to make dots smaller (e.g., '4' for larger dots)
          stroke: colors.palette.white,
          strokeWidth: 1
        }
      }
    : customChartConfig

  // Convert string labels to numeric values for dummy dataset calculation
  const numericYAxisLabels = YAxisLabels.map(parseNumericValue)

  // Assume: YAxisLabels = ['-1000', '-500', '0', '500', '1000']
  const yLabelIterator = yLabel([...YAxisLabels].reverse())

  // Real dataset
  const actualDataset = { ...datasets[0] }

  // Hidden dummy dataset (for Y-axis scaling only) - use numeric values
  const dummyDataset = {
    data: numericYAxisLabels.length > 0 ? [numericYAxisLabels[0], numericYAxisLabels[numericYAxisLabels.length - 1]] : [0, 1],
    color: () => 'transparent',
    strokeWidth: 0,
    withDots: false
  }

  const finalDatasets = [actualDataset, dummyDataset, ...datasets.slice(1)]

  // Dynamically extend width based on real data only
  const chartWidthExtended = isExpanded || getIsWeb() ? chartWidth * Math.max(Math.ceil(actualDataset.data.length / 30), 1) : chartWidth

  const scrollX = useSharedValue(0)
  const threshold = 40 // Customize threshold (in px)

  const duplicateYAxisStyle = useAnimatedStyle(() => ({
    opacity: scrollX.value > threshold ? 1 : scrollX.value / threshold
  }))

  const scrollRef = useRef<Animated.ScrollView>(null)

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x
    }
  })

  const scrollToOffset = (offset: number) => {
    scrollRef.current?.scrollTo({ x: offset, animated: false })
  }

  const panGesture = Gesture.Pan().onUpdate((event) => {
    const rawOffset = scrollX.value - event.translationY

    const clampedOffset = Math.max(0, Math.min(rawOffset, chartWidthExtended - chartWidth))

    runOnJS(scrollToOffset)(clampedOffset)
  })

  useEffect(() => {
    if (getIsWeb()) {
      scrollRef.current?.scrollTo({ x: 0, animated: false })
      scrollX.value = 0
    }
  }, [datasets])

  const HeaderComponent = () => (
    <Animated.View style={[styles.YAxisStyles, duplicateYAxisStyle]}>
      {YAxisLabels.map((val, idx) => (
        <Text key={idx} style={styles.YAxisLabels}>
          {yAxisPrefix}
          {val}
        </Text>
      ))}
    </Animated.View>
  )

  const Wrapper = isExpanded ? ScrollView : React.Fragment

  const ChartContent = (
    <View style={styles.RootContainer}>
      <Animated.ScrollView
        scrollEventThrottle={16}
        ref={scrollRef}
        onScroll={scrollHandler}
        horizontal={true}
        scrollEnabled={!isExpanded}
        contentContainerStyle={{ width: getIsWeb() ? chartWidth : chartWidthExtended }}
        style={{ height: chartHeight }}
      >
        {/* Right Y-axis (fades in after scroll threshold) */}
        <LineChart
          data={{
            labels: labels,
            datasets: finalDatasets
          }}
          width={chartWidthExtended}
          height={chartHeight}
          yAxisLabel={yAxisLabel}
          formatYLabel={() => `${yAxisPrefix}${yLabelIterator.next().value || ''}`}
          fromZero={false} // allow negative Y-axis values
          segments={4}
          chartConfig={chartConfig}
          withShadow={false}
          withVerticalLines={false}
          style={customChartStyle}
          decorator={decorator(chartWidthExtended, chartHeight, finalDatasets, average, YAxisLabels)}
        />
      </Animated.ScrollView>
      <HeaderComponent />
    </View>
  )

  return (
    <View style={[styles.contentContainerStyle, isExpanded && { width: chartWidth }]}>
      {customHeader?.()}
      <Wrapper style={[styles.containerStyles, isExpanded && { width: chartWidth, height: chartHeight }]}>
        {isLoading ? (
          <ActivityIndicator />
        ) : isExpanded ? (
          <GestureDetector gesture={panGesture}>{ChartContent}</GestureDetector>
        ) : (
          <>{ChartContent}</>
        )}
      </Wrapper>
      <Text style={[styles.textStyle, styles.containerStyles]}>{sessionCount >= 0 ? xTitle : <ActivityIndicator />}</Text>
    </View>
  )
}
