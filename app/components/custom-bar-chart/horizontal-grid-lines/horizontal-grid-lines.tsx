import { Device } from '@baazi-games/rn-utils-device'
import React from 'react'
import { View, ViewStyle } from 'react-native'
import { BAR_WIDTH, MIN_BAR_SPACING, styles } from './horizontal-grid-lines.styles'
import { getIsWeb } from '@poker-shots/utils'

interface HorizontalGridLinesProps {
  datasets: any
  chartWidth?: number
  chartHeight?: number
  segments?: number
  customHorizontalLineStyle?: ViewStyle
}

export const HorizontalGridLines = (props: HorizontalGridLinesProps) => {
  const { datasets, chartWidth = 0, chartHeight = 220, segments = 2, customHorizontalLineStyle, showMiddleOriginLine } = props

  const barCount = datasets?.[0]?.data?.length || 0
  const CHART_WIDTH = !getIsWeb() ? Math.max(chartWidth || Device.screenWidth - 70, barCount * BAR_WIDTH + (barCount - 1) * MIN_BAR_SPACING) : Math.max(chartWidth || (window.innerWidth - 300) / 2, barCount * BAR_WIDTH + (barCount - 1) * MIN_BAR_SPACING)

  return (
    <View style={styles.Flex}>
      {Array.from({ length: segments + 1 }).map((_, index) => {
        const lineHeight = (index / segments) * chartHeight
        return (
          <View
            key={`line-${index}`}
            style={[
              styles.HorizontalGridLine,
              index === 1 && showMiddleOriginLine && {
                borderWidth: 1
              }
              ,
              {
                width: CHART_WIDTH,
                top: chartHeight - lineHeight, // Adjust line height relative to the chart height
                borderStyle: index === 0 || index === segments - 1 ? 'solid' : 'dashed' // Solid for the last (bottom) line
              },
              customHorizontalLineStyle
            ]}
          />
        )
      })}
    </View>
  )
}
