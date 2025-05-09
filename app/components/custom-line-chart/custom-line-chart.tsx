import { colors } from '@poker-shots/theme'
import { EmptyMessage } from '@poker-shots/components'
import { Device } from '@poker-shots/utils'
import React from 'react'
import { ScrollView, Text, View } from 'react-native'
import { LineChart } from 'react-native-chart-kit'
import { styles } from './custom-line-chart.styles'
import { ActivityIndicator } from 'react-native'
import { Svg, Line } from 'react-native-svg'
import { fonts } from '@poker-shots/theme/fonts'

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

const decorator = (chartWidth: number, chartHeight: number, datasets: any[], average: number) => () => {
  const minY = Math.min(...datasets[0].data)
  const maxY = Math.max(...datasets[0].data)

  // Map average value to chart Y-coordinate
  const yPosition = (minY === 0 && maxY === 0) || datasets[0].data.length === 0 ? 0 : ((maxY - average) / (maxY - minY)) * chartHeight

  return (
    <Svg height="100%" width="100%">
      <Line
        x1="60"
        y1={yPosition}
        x2={chartWidth}
        y2={yPosition}
        stroke={colors.palette.black80} // Color of the line
        strokeDasharray="6 6" // Dotted line pattern
        strokeWidth="1"
      />
    </Svg>
  )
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
    yAxisLabel = ''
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

  return (
    <View style={[styles.contentContainerStyle, isExpanded && { width: chartWidth }]}>
      {customHeader?.()}
      <ScrollView horizontal>
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <LineChart
            data={{
              labels: labels,
              datasets: datasets
            }}
            width={chartWidth}
            height={chartHeight}
            yAxisLabel={yAxisLabel}
            formatYLabel={(yValue) => `${yAxisPrefix}${yValue}`}
            yAxisInterval={1}
            chartConfig={chartConfig}
            withShadow={withShadow}
            withVerticalLines={false}
            style={customChartStyle}
            decorator={decorator(chartWidth, chartHeight, datasets, average)}
          />
        )}
      </ScrollView>
      <Text style={[styles.textStyle, styles.containerStyles]}>{sessionCount >= 0 ? xTitle : <ActivityIndicator />}</Text>
    </View>
  )
}
