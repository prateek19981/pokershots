import React from 'react'
import { Text } from 'react-native'
import { View } from 'react-native'
import { colors } from '../../../theme'
import { styles } from './chart-legends.styles'

export interface LegendConfigInterface {
  title: string
  backgroundColor: string
  dottedLine?: boolean
}

interface ChartLegendsProps {
  showLegends?: boolean
  legendConfig?: LegendConfigInterface[]
}

export const ChartLegends = (props: ChartLegendsProps) => {
  const { showLegends = false, legendConfig = [] } = props

  // Bar Chart Legends
  return showLegends && legendConfig?.length
    ? (
      <View style={styles.Row}>
        {legendConfig.map((legend) => (
          <View key={legend.title} style={[styles.Row, styles.Margin]}>
            {legend.dottedLine
              ? (
                <View style={styles.DottedLine} />
              )
              : (
                <View style={[styles.LegendColor, { backgroundColor: legend?.backgroundColor || colors.palette.blue176 }]} />
              )}
            <Text style={styles.LegendTitle}>{legend.title}</Text>
          </View>
        ))}
      </View>
    )
    : null
}
