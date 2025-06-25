import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text, FlatList } from 'react-native'
import { styles } from './ev-chart.styles'
import cloneDeep from 'lodash/cloneDeep'
import { FilterButtonsNew, SessionListingCard } from '@poker-shots/components'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import {
  FILTERS,
  defaultFilterDetails,
  FilterStore,
  IFilterDetails,
  TournamentSessionsData,
  CashgameSessionsData
} from './../game-sessions/game-sessions.props'
import { usePokerShotSummaryFilter } from '../pokershot-home/cash-section/use-poker-shot-summary-filter'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery } from '@tanstack/react-query'
import { SessionData } from '../EVChartsScreen'
import moment from 'moment'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { IFilterStoreType, useFilterSortingStore, SortingFilterType } from '../../store/filter-sorting-store'
import { ListShimmerCardLoader } from '@poker-shots/components'
import { ProfitLossChart } from './../game-sessions/profit-loss-charts'
import classes from './ev-chart.module.css'
import { gameTypeFilterValues } from '../../components/sorting-filter-modal/sorting-filter-modal.presets'
import { buyInFilterValues } from '../../components/sorting-filter-modal/sorting-filter-modal.presets'
import { FilterButton } from '@poker-shots/components'
import WebHeader from '../../components/web-header'
import { GA_SCREEN_NAMES, GA_FILTER_NAME, createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { EmptyState } from '../../components/empty-state'

const STICKY_HEADER_KEY = 'sticky-header'
const STICKY_ELEMENT = { key: STICKY_HEADER_KEY }

const useFilterStore = create<FilterStore>()(
  immer((set) => ({
    filterDetails: defaultFilterDetails,
    applyFilter: (filter: Partial<IFilterDetails>) =>
      set((state) => {
        state.filterDetails = {
          today: false,
          yesterday: false,
          weekly: false,
          last_week: false,
          custom: false,
          ...filter
        }
      })
  }))
)
const MyCustomHeader = ({
  sessionCount,
  filterCount = 0,
  showFilters,
  filterDetails,
  resetFilters
}: {
  sessionCount?: number
  filterCount?: number
  showFilters?: () => void
  filterDetails?: IFilterDetails
  resetFilters?: () => void
}): React.ReactElement => {
  const [sortingFilterState, setSortingFilterState] = useState<SortingFilterType>(cloneDeep(filterDetails))

  const activeFilters = useMemo(() => {
    const activeFilters = []
    for (const key in sortingFilterState) {
      if (typeof sortingFilterState[key] === 'boolean' && sortingFilterState[key]) {
        activeFilters?.push(key)
      }
    }
    return activeFilters
  }, [sortingFilterState])
  const iscurrentFilterActive = (key) => activeFilters?.includes(key)
  const updateValue = useCallback((filterName: string, value: boolean | string, key: string) => {
    setSortingFilterState((prev) => {
      let newSortingFilterState: SortingFilterType
      switch (filterName) {
        case 'sortBy':
          newSortingFilterState = { ...prev, [key]: value }
          break

        default:
          newSortingFilterState = { ...prev, [key]: value }
          break
      }
      filterDetails?.applyFilter(newSortingFilterState)
      return newSortingFilterState
    })
  }, [])

  useEffect(
    () => () => {
      resetFilters?.()
    },
    []
  )

  return (
    <View style={(styles.HeaderContainer, { $$css: true, _: classes.flex })}>
      <Text style={styles.HeaderTitle}>{`Sessions (${sessionCount})`}</Text>
      <View style={{ $$css: true, _: classes.filterContainer }}>
        {[...gameTypeFilterValues, ...buyInFilterValues].map((filterValue) => (
          <FilterButton
            customTitleStyle={{ $$css: true, _: iscurrentFilterActive(filterValue.key) ? classes.activeFilter : classes.inActiveFilter }}
            customButtonContainer={{
              $$css: true,
              _: iscurrentFilterActive(filterValue.key) ? classes.activeFilterConatiner : classes.inActiveFilterContainer
            }}
            onPress={() => {
              updateValue('', !sortingFilterState[filterValue.key], filterValue.key)
              createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
                filterName: GA_FILTER_NAME.MINI_GAME_TYPE_FILTER,
                filterValue: filterValue.key,
                screenName: GA_SCREEN_NAMES.EV_CHART
              })
            }}
            title={filterValue.title}
            iconPosition={'right'}
          >
            <Text>{filterValue.title}</Text>
          </FilterButton>
        ))}
      </View>
    </View>
  )
}
const getFilterParams = (filterSortingDetails: IFilterStoreType, isTournament) => {
  const { sortKey, order, stakes, gameType } = filterSortingDetails.getRequestParams(isTournament)
  return {
    sortKey: sortKey,
    order: order,
    filter: { name: 'stakes', value: stakes },
    minigames_type_id: gameType
  }
}
type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>
interface IEVChart {
  route: {
    params: {
      isTournament: boolean
      tournamentSummaryData?: any
    }
  }
}
export const EvChartsScreen: React.FC<IEVChart> = ({ route }) => {
  const { isTournament, tournamentSummaryData } = route?.params || {}
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()

  const { filters, setFilterType, playerData, isLoading } = usePokerShotSummaryFilter()
  const sessionEndTime = playerData?.sessionEndTime

  const [isExpanded, setIsExpanded] = useState(false)
  const [isEVchartClicked, setIsEVchartClicked] = useState(false)

  const onClickShrink = (data) => {
    setIsEVchartClicked(data)
  }

  const onClickExpanded = (value) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      startDate: filters.startDate,
      endDate: filters.endDate,
      isTournament,
      handsCount,
      totalSessionsCount,
      isEVchartClicked,
      onClickShrink,
      setIsExpanded,
      sessionEndTime,
      tooltipLabelKey: 'ev_chart'
    })
    setIsExpanded(value)
  }
  const filterParams = useMemo(() => getFilterParams(filterSortingDetails, isTournament), [filterSortingDetails])
  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      start_date: filters.startDate ?? filters?.startDate,
      end_date: filters.endDate ?? filters?.endDate,
      user_id: AppConfig.userId,
      offset: pageParam,
      limit: 10,
      ...filterParams
    })
    return result?.msg[0] as CashgameSessionsData
  }
  const fetchTournamentSessions = async ({ pageParam }): Promise<TournamentSessionsData> => {
    const { order, gameType, sortKey, stakes } = filterSortingDetails.getRequestParams(isTournament)
    const result = await Api.getTournamentSessions({
      start_date: filters.startDate,
      end_date: filters.endDate,
      user_id: AppConfig.userId,
      sortkey: sortKey,
      from: pageParam,
      size: 10,
      buyin_filter: stakes,
      minigames_type_id: gameType,
      order
    })
    return result?.msg as TournamentSessionsData
  }
  const {
    data: gameSessionsList,
    isLoading: isSessionsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<CashgameSessionsData>({
    queryKey: [`cashgame-sessions-${filters.startDate}-${filters.endDate}`, JSON.stringify(filterParams)],
    queryFn: ({ pageParam = 0 }) => fetchCashgameSessions({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.sessionCount
      const nextOffset = allPages?.flatMap((page) => page.records).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: !isTournament
  })
  const {
    data: tournamentSessionsList,
    isLoading: isTournamentSessionsLoading,
    fetchNextPage: fetchNextTournamentPage,
    hasNextPage: hasNextTournamentPage
  } = useInfiniteQuery({
    queryKey: [`tournament-sessions-${filters.startDate}-${filters.endDate}`, JSON.stringify(filterParams)],
    queryFn: ({ pageParam = 0 }) => fetchTournamentSessions({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.total_records
      const nextOffset = allPages?.flatMap((page) => page?.records).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: isTournament
  })
  const handsCount = useMemo(() => gameSessionsList?.pages?.[0]?.totalHandsCount || 0, [gameSessionsList?.pages])
  const adjustedFilters = useMemo(() => {
    const baseFilters = FILTERS
    if (filters.filterType !== 'custom' && filters.filterType !== 'monthly' && filters.filterType !== 'last_month') {
      // Filter out the 'Custom' item if filterType is not 'custom'
      return baseFilters.filter((filter) => filter.key !== 'custom')
    }
    // Return the full array if filterType is 'custom'
    return baseFilters.map((filter) =>
      filter.key === 'custom'
        ? {
            ...filter,
            title: `${moment(filters.startDate)?.format("DD MMM' YY")} - ${
              moment(filters.endDate).isSame(moment(), 'day') ? 'Today' : moment(filters.endDate)?.format("DD MMM' YY")
            }`
          }
        : filter
    )
  }, [filters])
  const { filterDetails, applyFilter } = useFilterStore()
  const estimatedItemSize = 150
  useEffect(() => {
    // Change the filter details when the component loads
    if (!filters.filterType.indexOf('month')) {
      applyFilter({ custom: true })
    } else {
      applyFilter({ [filters.filterType]: true })
    }
  }, [applyFilter])
  useEffect(() => {
    const selectedFilter: any = Object.entries(filterDetails)
      .filter(([key, value]) => value === true) // Filter key-value pairs where value is true
      .map(([key]) => key) // Extract the keys
      .join(', ')
    setFilterType(selectedFilter)
  }, [filterDetails])

  const onSessionListItemPressed = useCallback(
    (data, currentFilters) => () => {
      createGAEvent(GA_EVENT_NAMES.SESSION_CARD_CLICKED, { screenName: GA_SCREEN_NAMES.EV_CHART })
      navigation.navigate(ScreensMap.SessionDetails.name, {
        isTournament,
        sessionData: JSON.stringify(data),
        start_date: currentFilters.startDate,
        end_date: currentFilters.endDate
      })
    },
    []
  )

  const onEndReachedHandListing = () => {
    if (isTournament && hasNextTournamentPage && !isTournamentSessionsLoading) {
      fetchNextTournamentPage()
    } else if (hasNextPage && !isSessionsLoading) {
      fetchNextPage()
    }
  }

  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperatorWeb} />

  const renderStickyElement = () => (
    <View style={styles.StickyHeader}>
      <MyCustomHeader
        sessionCount={totalSessionsCount}
        filterCount={filterSortingDetails?.numberOfFilters?.()}
        showFilters={filterSortingDetails.showFilters}
        filterDetails={filterSortingDetails}
        resetFilters={filterSortingDetails?.resetFilter}
      />
    </View>
  )

  const renderItem = ({ item }: { item: SessionData }): React.ReactElement => {
    if (item?.key === STICKY_HEADER_KEY) {
      return renderStickyElement()
    }
    return (
      <View style={styles.ListComponent}>
        {!item ? (
          <EmptyState
            message="No Sessions data are available"
            subMessage="Try adjusting the date range to explore your stats"
            emptyStateIcon="session_and_hands_empty"
          />
        ) : (
          <SessionListingCard data={item} isTournament={isTournament} onItemPresss={onSessionListItemPressed(item, filters)} />
        )}
      </View>
    )
  }

  const gameSessionData = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages?.flatMap((page) => page?.records) || []
    }
    return gameSessionsList?.pages?.flatMap((page) => page?.records) || []
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  const totalSessionsCount = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages[0]?.total_records || 0
    }
    return gameSessionsList?.pages?.[0]?.sessionCount || 0
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  const renderEVChartInfoComponent = () => (
    <View style={styles.ListHeaderContainer}>
      <ProfitLossChart
        startDate={filters.startDate}
        endDate={filters.endDate}
        isTournament={isTournament}
        handsCount={handsCount}
        sessionCount={totalSessionsCount}
        shouldShowHandsLabel={false}
        onHandleExpand={onClickExpanded}
        isExpanded={false}
        isEvChartData={true}
        sessionEndTime={sessionEndTime}
        isEVchartClicked={isEVchartClicked}
        screenName={GA_SCREEN_NAMES.EV_CHART}
        filterName={GA_FILTER_NAME.ALL_IN_EXPECTED_VALUE}
        tooltipLabelKey="ev_chart"
        toolTipContainerStyle={{ width: 240, maxHeight: 147, left: 392 }}
      />
      <View style={styles.BorderStyle} />
    </View>
  )
  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading || isTournamentSessionsLoading) {
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && hasNextPage) || (!isTournamentSessionsLoading && hasNextTournamentPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, hasNextTournamentPage, isSessionsLoading, isTournamentSessionsLoading])
  return (
    <View style={styles.mainContainer}>
      <WebHeader title={'EV Chart'} />
      <View style={styles.container}>
        <View style={styles.FilterContainer}>
          <FilterButtonsNew
            filters={adjustedFilters}
            filterDetails={filterDetails}
            showViewAll={false}
            applyFilter={applyFilter}
            screenName={GA_SCREEN_NAMES.EV_CHART}
            filterName={GA_FILTER_NAME.PERIOD}
          />
        </View>
      </View>

      <FlatList
        data={[STICKY_ELEMENT, ...gameSessionData]}
        renderItem={renderItem}
        estimatedItemSize={estimatedItemSize}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={renderItemSeperator}
        ListHeaderComponent={renderEVChartInfoComponent}
        onEndReached={onEndReachedHandListing}
        contentContainerStyle={styles.FlatListContainer}
        onEndReachedThreshold={0.5}
        stickyHeaderIndices={[1]}
        nestedScrollEnabled={true}
        ListFooterComponent={renderFooterComponent}
        ListEmptyComponent={
          isLoading ? (
            <ListShimmerCardLoader />
          ) : (
            <View style={styles.EmptyListContainer}>
              <EmptyState
                message="No Sessions data are available"
                subMessage="Try adjusting the date range to explore your stats"
                emptyStateIcon="session_and_hands_empty"
              />
            </View>
          )
        }
      />
    </View>
  )
}
