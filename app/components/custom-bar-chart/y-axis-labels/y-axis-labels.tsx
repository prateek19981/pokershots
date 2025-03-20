import React from 'react'
import { Text, ViewStyle } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../../theme'
import { styles } from './y-axis-labels.styles'
import { CLASSIFY_NUMBERS } from '../../performance-analysis/chart-section/chart-section.const'

interface YAxislabelsProps {
  datasets: any
  customChartConfig?: any
  chartHeight?: number
  segments?: number
  yAxisLabel?: string
  yAxisSuffix?: string
  yAxisLabelStyle?: ViewStyle
  classifyDataset?: string
}

export const YAxisLabels = (props: YAxislabelsProps) => {
  const {
    datasets,
    chartHeight = 220,
    customChartConfig = {},
    segments = 2,
    yAxisLabel = '',
    yAxisSuffix = '',
    yAxisLabelStyle = {},
    classifyDataset

  } = props

  // Calculate dynamic spacing
  const maxValue = Math.max(...datasets?.[0]?.data || [], 0) || 1
  const minValue = Math.min(...datasets?.[0]?.data || [], 0) || 0
  //classifyDataset === CLASSIFY_NUMBERS.allPositive ? labelValueMax : labelValueMin
  const renderPositiveLabel = Array.from({ length: segments + 1 }).map((_, index) => {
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
  })
  const renderNegativeLabel = Array.from({ length: segments + 1 }).map((_, index) => {
    const labelValue = Math.round((minValue / segments) * (datasets[0].data.length - (segments - index)))
    const lineHeight = (index / segments) * chartHeight
    if (index === 0)
    {
      return (
        <Text
          key={index}
          style={[
            styles.YAxisLabelText,
            { color: customChartConfig?.labelColor || colors.palette.grey909, bottom: chartHeight - lineHeight }
          ]}
        >
          {yAxisLabel}
          {0}
          {yAxisSuffix}
        </Text>
      )

    }
    else {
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

    }

  })
  const renderMixedLabel = (() => {
    const step = (maxValue - minValue) / segments // Step size between labels
    return Array.from({ length: segments + 1 }).map((_, index) => {
      const labelValue = Math.round(maxValue - step * index) // Calculate label value
      const lineHeight = (index / segments) * chartHeight // Calculate position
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
    })
  })()

  /* Static Y-Axis Labels */
  return (
    <View style={[styles.YAxisLabel, yAxisLabelStyle]}>

      {
        classifyDataset === CLASSIFY_NUMBERS.mixed
          ? renderMixedLabel
          : classifyDataset === CLASSIFY_NUMBERS.allPositive ? renderPositiveLabel : renderNegativeLabel
      }

    </View>
  )
}
