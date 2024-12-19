
import { FilterButton, IFilterButtonRef } from '../filter-button-new'
import { useGameStatsFiltersStore } from '../../store/game-stats-filter-store'
import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { ContextMenuAction } from 'react-native-context-menu-view'
import { FilterContextMenu } from '../filter-context-menu'
import { styles } from './stats-filters.styles'

export interface StatsFilterInterface {
  title: string
  value: number
  key: string
  desc: string
  selected: boolean
}

interface StatsFiltersProps {
  getStats: (period?: number, gameType?: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  gameStatsGameTypeFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
  selectedGameTypeFilter: StatsFilterInterface
  setSelectedGameTypeFilter: (filter: StatsFilterInterface) => void
}

export const StatsFilters = memo((props: StatsFiltersProps) => {
  const {
    getStats,
    gameStatsFilters,
    gameStatsGameTypeFilters,
    selectedFilter,
    setSelectedFilter,
    selectedGameTypeFilter,
    setSelectedGameTypeFilter
  } = props

  const {
    selectedStatsFilter,
    selectedMiniGameTypeFilter,
    setSelectedStatsFilter,
    setSelectedMiniGameTypeFilter
  } = useGameStatsFiltersStore()

  const filterButtonsRef = useRef<Array<IFilterButtonRef | null>>(gameStatsGameTypeFilters.map(() => null)).current
  const currentFilterSelectedIndex = useRef(0)
  const filtersScrollRef = useRef<ScrollView>(null)

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => gameStatsFilters?.map((filter) => ({
    title: filter.title,
    selected: selectedFilter.key === filter.key
  })), [gameStatsFilters, selectedFilter])

  const onContextMenuPress = useCallback(
    ({ nativeEvent }) => {
      if (nativeEvent?.index === 0 || nativeEvent?.index) {
        const userSelection = gameStatsFilters[nativeEvent.index]
        if (userSelection?.value || userSelection?.value === 0) {
          setSelectedFilter(userSelection)
          getStats(userSelection.value, selectedGameTypeFilter.value)
        }
      }
    },
    [getStats, selectedGameTypeFilter, gameStatsFilters]
  )

  const onFilterButtonPress = useCallback(
    async (key: string, index: number) => {
      if (index !== currentFilterSelectedIndex.current) {
        const currentIndex = currentFilterSelectedIndex.current
        filtersScrollRef.current?.scrollTo({ x: index * 60, y: 0, animated: true })
        await Promise.all([
          filterButtonsRef[currentIndex]?.toggleFilter(0),
          filterButtonsRef[index]?.toggleFilter(1)
        ])

        const selected = gameStatsGameTypeFilters.find((filter) => filter.key === key)
        if (selected) {
          setSelectedGameTypeFilter(selected)
          getStats(selectedStatsFilter.value, selected.value)
        }
        currentFilterSelectedIndex.current = index
      }
    },
    [filterButtonsRef, getStats, selectedStatsFilter, setSelectedGameTypeFilter, gameStatsGameTypeFilters]
  )

  useEffect(() => {
    filtersScrollRef.current?.scrollTo({ x: 0, y: 0, animated: false })
  }, [gameStatsGameTypeFilters])

  return (
    <View style={styles.Container}>
      <FilterContextMenu
        onContextMenuPress={onContextMenuPress}
        ContextMenuActionsFilters={ContextMenuActionsFilters}
        selectedTitle={selectedFilter.title}
        width={100}
      />
      <ScrollView
        ref={filtersScrollRef}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        contentContainerStyle={styles.ContentContainer}
      >
        {gameStatsGameTypeFilters.map(({ title, key }, index) => (
          <FilterButton
            ref={(ref) => (filterButtonsRef[index] = ref)}
            key={`button-${index}`}
            title={title}
            filterKey={key}
            onPress={() => onFilterButtonPress(key, index)}
            totalFilterCount={0}
            iconPosition={'right'}
            isForceDark={false}
            isInitialSelected={index === currentFilterSelectedIndex.current}
            rightIconName={'tick'}
          />
        ))}
      </ScrollView>
    </View>
  )
})
