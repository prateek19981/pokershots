import React from 'react'
import { View, Text } from 'react-native'
import { colors } from '../../../../theme'
import { styles } from './preflop-range-chart.styles'
import { FilterType, chartTable } from './preflop-range-chart.props'
import { IFilterDetails } from '../../preflop-range.props'

interface PreflopRangeChart {
  filterDetails: IFilterDetails
}

export const PreflopRangeChart = (props: PreflopRangeChart) => {
  const { filterDetails } = props

  let currentActiveFilter: FilterType

  if (filterDetails.filterShowAll) {
    currentActiveFilter = FilterType.FILTER_ALL
  } else if (filterDetails.filterTop) {
    currentActiveFilter = FilterType.FILTER_TOP
  } else if (filterDetails.filterMid) {
    currentActiveFilter = FilterType.FILTER_MID
  } else if (filterDetails.filterBottom) {
    currentActiveFilter = FilterType.FILTER_BOTTOM
  } else {
    currentActiveFilter = FilterType.FILTER_ALL
  }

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
