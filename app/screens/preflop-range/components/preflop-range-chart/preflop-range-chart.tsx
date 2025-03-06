import React, { memo, useMemo, useState } from 'react'
import { View, Text } from 'react-native'
import { colors } from '../../../../theme'
import { styles } from './preflop-range-chart.styles'
import { FilterType, chartTable } from './preflop-range-chart.props'
import { IFilterDetails } from '../../preflop-range.props'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { Device } from '@poker-shots/utils'

interface PreflopRangeChart {
  isModalVisible?: boolean
  filterDetails: IFilterDetails
  onItemPress: (...args) => void
}
const isWeb = Device.isWeb
const screenWidth = isWeb &&  window?.innerWidth - 32 || 51

interface PreflopChartCellProps {
  cell: { label: string; filterType: FilterType }
  currentActiveFilter: FilterType
  onItemPress: (...args) => void
  isSelected: boolean
  isModalVisible?: boolean
  numOfCell?: number
}

const PreflopChartCell = memo((props: PreflopChartCellProps) => {
  const { cell, currentActiveFilter, onItemPress, isSelected, isModalVisible, numOfCell = 13 } = props
  const dynamicCellWidth = isWeb ? Math.min(1440, (Math.max(720, screenWidth) - 360) / numOfCell) : 51

  const getCellColor = (filterType: FilterType): string => {
    switch (filterType) {
      case FilterType.FILTER_TOP:
        return colors.palette.green92D
      case FilterType.FILTER_MID:
        return colors.palette.yellowF3F
      default:
        return colors.palette.redFA
    }
  }

  const getOpacityStyle = (filterType: FilterType): object | null => {
    if (isSelected && isModalVisible) return { opacity: 0.5 }
    if (currentActiveFilter === FilterType.FILTER_ALL) return null
    return filterType !== currentActiveFilter ? { opacity: 0.3 } : null
  }

  const cellColor = getCellColor(cell.filterType)
  const opacityStyle = getOpacityStyle(cell.filterType)

  const [firstCard, secondCard, cardType, position] = cell?.label ?? []
  return (
    <CustomTouchableOpacity
      style={[styles.CellContainer, { backgroundColor: cellColor, width: dynamicCellWidth }, opacityStyle, isWeb && { height: 40 }]}
      onPress={() => onItemPress(firstCard, secondCard, cardType, position)}
    >
      {!!cell?.label && <Text style={styles.CellText}>{cell?.label}</Text>}
    </CustomTouchableOpacity>
  )
})

export const PreflopRangeChart = memo((props: PreflopRangeChart) => {
  const { isModalVisible, filterDetails, onItemPress } = props
  const [selectedCell, setSelectedCell] = useState<string | null>(null)

  const handleCellPress = (firstCard: string, secondCard: string, cardType: string, position: string) => {
    const cellKey = cardType ? `${firstCard}${secondCard}${cardType}` : `${firstCard}${secondCard}`
    setSelectedCell(cellKey) // Update the selected cell
    onItemPress(firstCard, secondCard, cardType, position) // Call the passed function
  }

  const currentActiveFilter = useMemo((): FilterType => {
    if (filterDetails.filterShowAll) return FilterType.FILTER_ALL
    if (filterDetails.filterTop) return FilterType.FILTER_TOP
    if (filterDetails.filterMid) return FilterType.FILTER_MID
    if (filterDetails.filterBottom) return FilterType.FILTER_BOTTOM
    return FilterType.FILTER_ALL
  }, [filterDetails])

  return (
    <View style={isWeb && styles.ChartContainer}>
      {chartTable.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.RowContainer}>
          {row.map((cell, colIdx) => (
            <PreflopChartCell
              key={`${rowIdx}-${colIdx}`}
              cell={cell}
              isModalVisible={isModalVisible}
              currentActiveFilter={currentActiveFilter}
              onItemPress={(firstCard, secondCard, cardType, position) => handleCellPress(firstCard, secondCard, cardType, position)}
              isSelected={selectedCell === `${cell?.label}`}
              numOfCell={row.length}
            />
          ))}
        </View>
      ))}
    </View>
  )
})
