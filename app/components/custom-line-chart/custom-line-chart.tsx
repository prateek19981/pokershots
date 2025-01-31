import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import React from 'react'
import { ScrollView, Text, View } from 'react-native'
import { LineChart } from 'react-native-chart-kit'
import { styles } from './custom-line-chart.styles'
import { ActivityIndicator } from 'react-native'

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
  customChartStyle?: any
  customChartConfig?: any
  yAxisLabel?: string
  xTitle?: string
  yTitle?: string
  sessionCount?: number
  isLoading?: boolean
  customHeader?: () => React.JSX.Element
}

const defaultChartConfig = {
  backgroundColor: colors.palette.whiteF5F,
  backgroundGradientFrom: colors.palette.white,
  backgroundGradientTo: colors.palette.white,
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
  fillShadowGradientOpacity: 0.05, // Opacity for the shaded area
  fillShadowGradientFrom: colors.palette.blue04, // Start color of the shaded area
  fillShadowGradientTo: colors.palette.white00
}

export const CustomLineChart = (props: CustomLineChartProps) => {
  const {
    datasets = [],
    labels = [],
    withShadow = false,
    chartWidth = screenWidth,
    chartHeight = 220,
    yAxisSuffix = '',
    yAxisLabel = '',
    customChartStyle = {},
    customChartConfig = defaultChartConfig,
    xTitle = '',
    customHeader = null
  } = props
  return (
    <View style={styles.contentContainerStyle}>
      {customHeader?.()}
      <ScrollView horizontal>
        <LineChart
          data={{
            labels: labels,
            datasets: datasets
          }}
          width={chartWidth}
          height={chartHeight}
          yAxisLabel={yAxisLabel}
          yAxisSuffix={yAxisSuffix}
          yAxisInterval={1}
          chartConfig={customChartConfig}
          withShadow={withShadow}
          withVerticalLines={false}
          style={customChartStyle}
          getDotColor={() => colors.palette.blue04}
        />
      </ScrollView>
      <Text style={[styles.textStyle, styles.containerStyles]}>{xTitle ? xTitle : <ActivityIndicator />}</Text>
    </View>
  )
}
