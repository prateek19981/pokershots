import React, { useCallback, useMemo } from 'react'
import { ActivityIndicator, Text, ViewStyle } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../theme'
import { MIN_BAR_SPACING, styles } from './custom-horizontal-bar-chart.styles'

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
  xAxisLabel?: string
  yAxisSuffix?: string
  customStyle?: ViewStyle
  xAxisLabelStyle?: ViewStyle
  showLegends?: boolean
  legendConfig?: LegendConfigInterface[]
  isLoadingChart?: boolean
}

export const CustomHorizontalBarChart = (props: CustomBarChartProps) => {
  const {
    customStyle,
    datasets,
    labels,
    chartHeight = 220,
    customChartConfig = {},
    showLegends = false,
    legendConfig = [],
    isLoadingChart = false
  } = props

  // Extract dataset keys and values
  const datasetKeys = Object.keys(datasets || {}) // ['mobile', 'desktop']
  const numberOfBars = datasets[datasetKeys?.[0]]?.length || 0 // Assuming all datasets have same length

  const allData = datasetKeys.flatMap((key) => datasets[key])

  const maxAbsValue = Math.max(...allData.map(Math.abs)) || 1

  const ContainerStyles = useMemo<ViewStyle>(() => ({ height: chartHeight + 70, width: '100%' }), [chartHeight])

  const getHorizontalGridLinesStyle = useCallback(
    (barIndex) => ({
      marginTop: barIndex > 0 ? MIN_BAR_SPACING : 0, // Space between bars
      borderBottomStyle: customChartConfig?.strokeDasharray ? 'dashed' : 'solid'
    }),
    [customChartConfig]
  )
  if (isLoadingChart)
    return (
      <View style={[styles.EmptyContainer, ContainerStyles]}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )

  if (!numberOfBars)
    return (
      <View style={[styles.EmptyContainer, ContainerStyles]}>
        <Text style={styles.NoDataText}>No Data Available for this filter</Text>
      </View>
    )

  return (
    <View style={[styles.ContentContainerStyle, customStyle]}>
      <View style={[styles.ChartContainer, { maxHeight: chartHeight }]}>
        {/* Render horizontal bars */}
        {Array.from({ length: numberOfBars }).map((_, barIndex) => (
          <View key={`bar-group-${barIndex}`} style={styles.BarContainer}>
            {/* Horizontal grid lines */}
            <View style={[styles.HorizontalGridLines, getHorizontalGridLinesStyle(barIndex)]} />

            {/* Render each dataset as a bar */}
            {datasetKeys.map((key, index) => {
              const value = datasets[key][barIndex]
              const barWidth = `${(Math.abs(value) / maxAbsValue) * 100}%`
              return (
                <View
                  key={`bar-${key}-${barIndex}`}
                  style={[
                    styles.BarStyle,
                    {
                      width: barWidth,
                      backgroundColor: customChartConfig?.barColors?.[key] || colors.palette.blue176,
                      marginTop: index > 0 ? MIN_BAR_SPACING : 0
                    }
                  ]}
                />
              )
            })}
          </View>
        ))}

        {/* Render X-axis labels */}
        <View style={styles.XAxisContainer}>
          {labels.map((label) => (
            <View key={`label-${label}`} style={styles.LabelContainer}>
              <Text style={styles.LabelText}>{label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Legends */}
      {showLegends && legendConfig?.length
        ? (
          <View style={styles.LegendContainer}>
            {legendConfig.map((legend) => (
              <View key={legend.title} style={[styles.Row, styles.Margin]}>
                <View style={[styles.LegendColor, { backgroundColor: legend?.backgroundColor || colors.palette.blue176 }]} />
                <Text style={styles.LegendTitle}>{legend.title}</Text>
              </View>
            ))}
          </View>
        )
        : null}
    </View>
  )
}
