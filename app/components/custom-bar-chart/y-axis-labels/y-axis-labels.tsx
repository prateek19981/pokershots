import React from 'react'
import { Text, ViewStyle } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../../theme'
import { styles } from './y-axis-labels.styles'

interface YAxislabelsProps {
  datasets: any
  customChartConfig?: any
  chartHeight?: number
  segments?: number
  yAxisLabel?: string
  yAxisSuffix?: string
  yAxisLabelStyle?: ViewStyle
}

export const YAxisLabels = (props: YAxislabelsProps) => {
  const {
    datasets,
    chartHeight = 220,
    customChartConfig = {},
    segments = 2,
    yAxisLabel = '',
    yAxisSuffix = '',
    yAxisLabelStyle = {}
  } = props

  // Calculate dynamic spacing
  const maxValue = Math.max(...datasets?.[0]?.data || [], 0) || 1

  /* Static Y-Axis Labels */
  return (
    <View style={[styles.YAxisLabel, yAxisLabelStyle]}>
      {Array.from({ length: segments + 1 }).map((_, index) => {
        const labelValue = Math.round((maxValue / segments) * (segments - index))
        const lineHeight = (index / segments) * chartHeight
        return (
          <Text
            key={index}
            style={[
              styles.YAxisLabelText,
              { color: customChartConfig?.labelColor || colors.palette.grey909, bottom: chartHeight - lineHeight }
            ]}
          >
            {yAxisLabel}
            {labelValue}
            {yAxisSuffix}
          </Text>
        )
      })}
    </View>
  )
}
