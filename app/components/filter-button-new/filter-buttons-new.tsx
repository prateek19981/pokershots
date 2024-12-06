import React, { FunctionComponent, useCallback, useMemo, useRef } from 'react'
import { ImageStyle, ScrollView, View } from 'react-native'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'

import { FilterButton, IFilterButtonRef } from './filter-button.nonanimated'

import { styles } from './filter-buttons-new.styles'

interface FilterType {
  key?: string
  enabled?: boolean
  order?: number
  title?: string
  icon?: string
  iconStyle?: ImageStyle
  label?: string
}

export interface FilterButtonsProps {
  filters: FilterType[]
  filterDetails: any
  applyFilter: any
  onViewAllFiltersPress?: () => void | null
  mainFilterTitle?: string
  showViewAll?: boolean
  multiSelectAllowed?: boolean
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = (props) => {
  const { filterDetails, showViewAll = true, onViewAllFiltersPress, filters, mainFilterTitle = 'Filter', applyFilter, multiSelectAllowed = false } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const isFocused = useIsFocused()

  const mainButtonRef = useRef<IFilterButtonRef>(null)
  const childButtonsRef = useRef<IFilterButtonRef>({}).current

  const filterValues = useMemo(
    () =>
      filters
        .map((filter: FilterType) => ({
          ...filter,
          value: !!filterDetails[filter.key]
        }))
        // .sort((a: FilterType, b: FilterType) => {
        //   if (filterDetails[a.key] && !filterDetails[b.key]) {
        //     return -1
        //   }
        //   if (filterDetails[b.key] && !filterDetails[a.key]) {
        //     return 1
        //   }
        //   return a.order - b.order
        // })
        ,
    [isFocused]
  )

  const filterOrder = useMemo(() => filterValues.map((filter) => filter.order).join(''), [filterValues])

  useFocusEffect(
    useCallback(() => {
      filterValues.forEach((el) => childButtonsRef[el.key]?.toggleFilter(filterDetails[el.key] ? 1 : 0))
      mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
    }, [totalFilterCount])
  )

  const onPressButtonFilter = (filterKey: string, value: boolean) => {
    // TODO: [Chirayu] Check if vibration needed
    const newValue = !value

    if (!multiSelectAllowed) {
      Object.keys(childButtonsRef).forEach((key) => {
        const val = filterKey !== key ? 0 : newValue ? 1 : 0
        childButtonsRef[key]?.toggleFilter(val)
      })
    } else {
      childButtonsRef[filterKey]?.toggleFilter(newValue ? 1 : 0)
    }
   
    applyFilter({ [filterKey]: newValue })
  }

  const FilterButtons = useMemo(
    () => (
      <ScrollView
        showsHorizontalScrollIndicator={false}
        overScrollMode={'always'}
        horizontal={true}
        contentContainerStyle={styles.FilterButtonsScroll}
      >
        {filterValues.map((filter, index) => {
          if (filter.enabled) {
            return (
              <FilterButton
                ref={(ref) => {
                  childButtonsRef[filter.key] = ref
                }}
                key={filter.key}
                filterKey={filter.key}
                title={filter.title}
                onPress={onPressButtonFilter}
                iconPosition={'right'}
                icon={filter.icon}
                iconStyle={filter.iconStyle}
                label={filter.label}
              />
            )
          }
          return null
        })}
      </ScrollView>
    ),
    [filterValues, filters, filterOrder, isFocused]
  )

  return (
    <View testID="games-lobby-filter" style={[styles.Container, !showViewAll && styles.ContainerNoViewAll]}>
      {showViewAll ? (
        <FilterButton
          ref={mainButtonRef}
          key={'button-filter'}
          title={mainFilterTitle}
          filterKey={'view-all'}
          onPress={onViewAllFiltersPress}
          totalFilterCount={totalFilterCount}
          iconPosition={'left'}
        />
      ) : null}
      {FilterButtons}
    </View>
  )
}
