import React, { useState, useCallback } from 'react'
import { ScrollView, View, ViewStyle } from 'react-native'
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
  selectedGameType?: string
  onGameTypeChange?: (type: string) => void
  shouldShowGameTypeDropdown?: boolean
}

const GAME_TYPE_OPTIONS = [
  { key: 'cashgame', title: 'Cash Game', label: 'Cash Game' },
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
    selectedGameType,
    containerStyle,
    onGameTypeChange,
    shouldShowGameTypeDropdown = true
  } = props

  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [gameTypeFilter, setGameTypeFilter] = useState('cashgame')
  const handleGameTypeChange = (filter: any) => {
    const selectedType = Object.keys(filter)[0]
    onGameTypeChange && onGameTypeChange(selectedType)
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
      {shouldShowGameTypeDropdown && <View style={styles.DropDownContainer}>
        <DropdownButton
          index={0}
          displayTitle={selectedGameType && selectedGameType === 'tournament' ? 'Tournament' : 'Cash Game'}
          dropDownData={GAME_TYPE_OPTIONS}
          filterDetails={gameTypeFilter}
          applyFilter={handleGameTypeChange}
          selectedType={selectedGameType}
          CustomHeight="auto"
        />
      </View>}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ScrollContainer}>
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
