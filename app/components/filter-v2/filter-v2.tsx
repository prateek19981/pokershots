import React, { useState, useCallback } from 'react'
import { ScrollView, ViewStyle } from 'react-native'
import { styles } from './filter-v2.styles'
import { FilterItem } from '../filter-item/filter-item'
import { CardView, DropdownButton } from '@poker-shots/components'

export interface FilterOptions {
  name: string
  label: string
  testID?: string
  leftComponent?: React.ReactElement
  filterItemStyle?: ViewStyle
}

type FilterComponentProps = {
  filterItems: Array<FilterOptions>
  onSelect: (selectedFilters: string[]) => void
  fixedComponent?: React.ReactElement
  isMultipleSelect?: boolean
  activeFilter?: string
  containerStyle?: ViewStyle
  onGameTypeChange?: (type: string) => void
}

const GAME_TYPE_OPTIONS = [
  { key: 'cashgames', title: 'Cash Games', label: 'Cash Games' },
  { key: 'tournament', title: 'Tournament', label: 'Tournament' }
]

// Supports both single and multiple support in multiple support array is traversed while
// in single select the selected item is always kept at the 0th index so direct access is used
// This component also support keeping a filter fixed for the first item just pass it as a fixedComponent

export const FilterComponent: React.FC<FilterComponentProps> = (props) => {
  const {
    filterItems,
    onSelect,
    fixedComponent,
    isMultipleSelect = false,
    activeFilter,
    containerStyle,
    onGameTypeChange
  } = props
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [gameTypeFilter, setGameTypeFilter] = useState({ cashgames: true, tournament: false })

  const handleGameTypeChange = (filter: any) => {
    setGameTypeFilter(filter)
    if (onGameTypeChange) {
      const selectedType = Object.keys(filter).find(key => filter[key]) || 'cashgames'
      onGameTypeChange(selectedType)
    }
  }

  const isSelected = (filter: { name: string; label: string }) => {
    if (activeFilter) {
      if (selectedFilters?.length) {
        setSelectedFilters([])
      }
      return activeFilter === filter?.name
    } else {
      return isMultipleSelect ? selectedFilters.includes(filter.name) : selectedFilters[0] === filter.name
    }
  }

  const handleSelect = useCallback(
    (filter: string) => {
      if (isMultipleSelect) {
        const isSelected = selectedFilters.includes(filter)
        const newSelectedFilters = isSelected ? selectedFilters.filter((item) => item !== filter) : [...selectedFilters, filter]

        setSelectedFilters(newSelectedFilters)
        onSelect(newSelectedFilters)
      } else {
        setSelectedFilters([filter])
        onSelect([filter])
      }
    },
    [isMultipleSelect, selectedFilters]
  )

  return (
    <CardView style={[styles.Container, containerStyle]}>
      {!!fixedComponent && fixedComponent}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ScrollContainer}>
        <DropdownButton
          index={0}
          displayTitle={gameTypeFilter.cashgames ? 'Cash Games' : 'Tournament'}
          dropDownData={GAME_TYPE_OPTIONS}
          filterDetails={gameTypeFilter}
          applyFilter={handleGameTypeChange}
        />
        {filterItems?.map((filter: FilterOptions) => (
          <FilterItem
            key={filter.name}
            name={filter.name}
            label={filter.label}
            isSelected={isSelected(filter)}
            onPress={handleSelect}
            leftComponent={filter?.leftComponent}
            filterItemStyle={filter?.filterItemStyle}
          />
        ))}
      </ScrollView>
    </CardView>
  )
}
