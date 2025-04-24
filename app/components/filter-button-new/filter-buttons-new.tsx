import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { ImageStyle, ScrollView, View, ViewStyle } from 'react-native'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'

import { FilterButton, IFilterButtonRef } from './filter-button.nonanimated'

import { styles } from './filter-buttons-new.styles'
import { TextStyle } from 'react-native'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME } from '../../utils/ga-events'

const SCROLL_TO_END_DELAY = 100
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
  customTitleStyle?: TextStyle
  screenName?: string
  filterName?: string
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = (props) => {
  const {
    filterDetails,
    showViewAll = false,
    onViewAllFiltersPress,
    filters,
    mainFilterTitle = 'Filter',
    applyFilter,
    multiSelectAllowed = false,
    customTitleStyle = {},
    screenName = '',
    filterName = '',
    isChartSection = false
  } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const isFocused = useIsFocused()
  const isCustomFilter = filters.some((filter) => filter.key === 'custom')
  const scrollViewRef = useRef<ScrollView>(null)

  const mainButtonRef = useRef<IFilterButtonRef>(null)
  const childButtonsRef = useRef<IFilterButtonRef>({}).current

  const scrollToRight = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true })
  }

  useEffect(() => {
    if (isCustomFilter) {
      setTimeout(scrollToRight, SCROLL_TO_END_DELAY) // Small delay ensures UI is ready
    }
  }, [isCustomFilter])

  const filterValues = useMemo(
    () =>
      filters.map((filter: FilterType) => ({
        ...filter,
        value: !!filterDetails[filter.key]
      })),
    [filters, filterDetails, isFocused]
  )
  // useEffect(() => {
  //   // Identify which filter is the "current week" filter
  //   const currentWeekFilter = filters.find(filter => filter.key === 'weekly') // Replace 'current_week' with your actual key

  //   if (currentWeekFilter) {
  //     const newFilterState = {}

  //     // First set all to false
  //     filters.forEach(filter => {
  //       newFilterState[filter.key] = false
  //     })

  //     // Then set current week to true
  //     newFilterState[currentWeekFilter.key] = true

  //     // Apply the filter
  //     applyFilter(newFilterState)
  //   }
  // }, [filters, applyFilter, isFocused])

  const filterOrder = useMemo(() => filterValues.map((filter) => filter.order).join(''), [filterValues])

  useFocusEffect(
    useCallback(() => {
      filterValues.forEach((el) => childButtonsRef[el.key]?.toggleFilter(filterDetails[el.key] ? 1 : 0))
      mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
    }, [filterValues, totalFilterCount, childButtonsRef, filterDetails])
  )

  const onPressButtonFilter = (filterKey: string, value: boolean) => {
    // TODO: [Chirayu] Check if vibration needed
    const newValue = !value
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, { filterName: filterName, filterValue: filterKey, screenName: screenName })
    if (!multiSelectAllowed && !newValue) return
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
        overScrollMode={'always'}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        ref={scrollViewRef}
        contentContainerStyle={[styles.FilterButtonsScroll,isChartSection && {paddingLeft:0}]}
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
                customTitleStyle={customTitleStyle}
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
    <View style={[styles.Container, !showViewAll && styles.ContainerNoViewAll]}>
      {showViewAll ? (
        <FilterButton
          ref={mainButtonRef}
          key={'button-filter'}
          title={mainFilterTitle}
          filterKey={'view-all'}
          onPress={onViewAllFiltersPress}
          totalFilterCount={totalFilterCount}
          iconPosition={'left'}
          customTitleStyle={customTitleStyle}
        />
      ) : null}
      {FilterButtons}
    </View>
  )
}
