import React from 'react'
import { View, Text } from 'react-native'
import { colors } from 'app/theme/colors'
import { styles } from './preflop-range-chart.styles'
import { FilterType, chartTable } from './preflop-range-chart.props'
import { IFilterDetails } from '../preflop-range.props'

interface PreflopRangeChart {
  filterDetails: IFilterDetails
}

export const PreflopRangeChart = (props: PreflopRangeChart) => {
  const { filterDetails } = props
  const currentActiveFilter = filterDetails.filterShowAll
    ? FilterType.FILTER_ALL
    : filterDetails.filterTop
    ? FilterType.FILTER_TOP
    : filterDetails.filterMid
    ? FilterType.FILTER_MID
    : filterDetails.filterBottom
    ? FilterType.FILTER_BOTTOM
    : FilterType.FILTER_ALL

  return (
    <View>
      {chartTable.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.RowContainer}>
          {row.map((cell, colIdx) => {
            const colorCoding = {
              backgroundColor:
                cell?.filterType === FilterType.FILTER_TOP
                  ? colors.palette.green92D
                  : cell.filterType === FilterType.FILTER_MID
                  ? colors.palette.yellowF3F
                  : colors.palette.redFA
            }

            const opacityStyle =
              currentActiveFilter === FilterType.FILTER_ALL ? null : cell?.filterType !== currentActiveFilter ? { opacity: 0.7 } : null
            return (
              <View key={`${rowIdx}-${colIdx}`} style={[styles.CellContainer, colorCoding, opacityStyle]}>
                <Text style={styles.CellText}>{cell?.label}</Text>
              </View>
            )
          })}
        </View>
      ))}
    </View>
  )
}
