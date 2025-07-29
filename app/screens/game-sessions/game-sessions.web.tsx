import React, { useCallback, useEffect, useMemo, useState } from 'react'
import WebHeader from '../../components/web-header'
import cloneDeep from 'lodash/cloneDeep'
import moment from 'moment'
import classes from './game-sessions.module.css'
import { View, Text, FlatList } from 'react-native'
import { styles } from './game-sessions.style'
import { FilterButtonsNew, HomeDetailCard, SessionListingCard } from '@poker-shots/components'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import {
  FILTERS,
  defaultFilterDetails,
  FilterStore,
  IFilterDetails,
  TournamentSessionsData,
  CashgameSessionsData
} from './game-sessions.props'
import { usePokerShotSummaryFilter } from '../pokershot-home/cash-section/use-poker-shot-summary-filter'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery } from '@tanstack/react-query'
import { SessionData } from '../EVChartsScreen'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SortingFilterModal } from '../../components/sorting-filter-modal/sorting-filter-modal'
import { IFilterStoreType, useFilterSortingStore, SortingFilterType } from '../../store/filter-sorting-store'
import { ListShimmerCardLoader, ShimmerCardLoader } from '@poker-shots/components'
import { getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home'
import { ProfitLossChart } from './profit-loss-charts'
import { gameTypeFilterValues } from '../../components/sorting-filter-modal/sorting-filter-modal.presets'
import { buyInFilterValues } from '../../components/sorting-filter-modal/sorting-filter-modal.presets'
import { FilterButton } from '@poker-shots/components'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { EmptyState } from '../../components/empty-state'

const STICKY_HEADER_KEY = 'sticky-header'
const STICKY_ELEMENT = { key: STICKY_HEADER_KEY }
const INFO_BOX_WIDTH = '23.5%'
const INFO_BOX_HEIGHT = 98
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
  resetFilters,
  isTournament = false
}: {
  sessionCount?: number
  filterCount?: number
  showFilters?: () => void
  filterDetails?: IFilterDetails
  resetFilters?: () => void
  isTournament?: boolean
}): React.ReactElement => {
  const [sortingFilterState, setSortingFilterState] = useState<SortingFilterType>(cloneDeep(filterDetails))

  const activeFilters = useMemo(() => {
    const activeFilters = []
    for (const key in sortingFilterState) {
      if (typeof sortingFilterState[key] === 'boolean' && sortingFilterState[key]) {
        activeFilters.push(key)
      }
    }
    return activeFilters
  }, [sortingFilterState])
  const iscurrentFilterActive = (key) => activeFilters.includes(key)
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
                filterName: GA_FILTER_NAME.GAME_TYPE_FILTER,
                filterValue: filterValue.key,
                screenName: isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME
              })
            }}
            title={filterValue.title}
            iconPosition={'right'}
          >
            <Text>{filterValue.title}</Text>
          </FilterButton>
        ))}
        <SortingFilterModal filterDetails={sortingFilterState} />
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
interface IGameSessions {
  route: {
    params: {
      isTournament: boolean
      tournamentSummaryData?: any
      preFillFilters?: any
    }
  }
}
export const GameSessions: React.FC<IGameSessions> = ({ route }) => {
  const { isTournament, preFillFilters, screenNameRef } = route?.params || {}
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()
  const { filters, setFilterType, playerData, tournamentSummaryData, isLoading } = usePokerShotSummaryFilter({
    defaultSelection: preFillFilters.filterType,
    defaultStartDate: preFillFilters.startDate,
    defaultEndDate: preFillFilters.endDate
  })
  const sessionEndTime = playerData?.sessionEndTime
  const [isExpanded, setIsExpanded] = useState(false)

  const onClickExpanded = (value) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      startDate: filters.startDate,
      endDate: filters.endDate,
      isTournament,
      handsCount,
      totalSessionsCount,
      setIsExpanded,
      sessionEndTime,
      tooltipLabelKey: 'game_session'
    })
    setIsExpanded(value)
  }

  const sessionsInfoBoxData = isTournament
    ? getTournamentInfoBoxData(tournamentSummaryData, INFO_BOX_WIDTH, INFO_BOX_HEIGHT, styles.InfoBoxTitle, styles.InfoBoxValue)
    : getCashInfoBoxData(playerData, styles.InfoBoxTitle, styles.InfoBoxValue, styles.CustomContainer, INFO_BOX_WIDTH, INFO_BOX_HEIGHT)

  const filterParams = useMemo(() => getFilterParams(filterSortingDetails, isTournament), [filterSortingDetails])
  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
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
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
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
    if (preFillFilters.filterType !== 'custom' && preFillFilters.filterType !== 'monthly' && preFillFilters.filterType !== 'last_month') {
      // Filter out the 'Custom' item if filterType is not 'custom'
      return baseFilters.filter((filter) => filter.key !== 'custom')
    }
    // Return the full array if filterType is 'custom'
    return baseFilters.map((filter) =>
      filter.key === 'custom'
        ? {
            ...filter,
            title: `${moment(preFillFilters.startDate)?.format("DD MMM' YY")} - ${
              moment(preFillFilters.endDate).isSame(moment(), 'day') ? 'Today' : moment(preFillFilters.endDate)?.format("DD MMM' YY")
            }`
          }
        : filter
    )
  }, [preFillFilters])

  const { filterDetails, applyFilter } = useFilterStore()
  const estimatedItemSize = 150
  useEffect(() => {
    // Change the filter details when the component loads
    if (!preFillFilters.filterType.indexOf('month')) {
      applyFilter({ custom: true })
    } else {
      applyFilter({ [preFillFilters.filterType]: true })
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
    (data, currentFilters, endTime) => () => {
      createGAEvent(GA_EVENT_NAMES.SESSION_CARD_CLICKED, {
        screenName: isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME
      })
      navigation.navigate(ScreensMap.SessionDetails.name, {
        isTournament,
        sessionData: JSON.stringify(data),
        start_date: currentFilters.startDate ?? preFillFilters.startDate,
        end_date: currentFilters.endDate ?? preFillFilters.endDate,
        sessionEndTime: endTime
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
  const renderStickyElement = useCallback(
    () => (
      <View style={styles.StickyHeader}>
        <MyCustomHeader
          sessionCount={totalSessionsCount}
          filterCount={filterSortingDetails?.numberOfFilters?.()}
          showFilters={filterSortingDetails.showFilters}
          filterDetails={filterSortingDetails}
          isTournament={isTournament}
          resetFilters={filterSortingDetails?.resetFilter}
        />
      </View>
    ),
    [totalSessionsCount, filterSortingDetails]
  )

  const renderSessionInfoComponent = () => (
    <View key="main-header" style={styles.ListHeaderContainer}>
      <View>{HomeDetailComponent}</View>
      <ProfitLossChart
        startDate={filters.startDate}
        endDate={filters.endDate}
        isTournament={isTournament}
        handsCount={handsCount}
        sessionCount={totalSessionsCount}
        shouldShowHandsLabel={false}
        onHandleExpand={onClickExpanded}
        isExpanded={false}
        sessionEndTime={sessionEndTime}
        tooltipLabelKey="game_session"
        toolTipContainerStyle={{ width: 240, maxHeight: 147, left: 392 }}
      />
      <View style={styles.BorderStyle} />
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
          <SessionListingCard
            data={item}
            isTournament={isTournament}
            onItemPresss={onSessionListItemPressed(item, filters, sessionEndTime)}
          />
        )}
      </View>
    )
  }

  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperatorWeb} />
  const gameSessionData = useMemo(() => {
    if (isTournament) {
      const tournamentSessionsListData = tournamentSessionsList?.pages?.flatMap((page) => page?.records) || []
      const updatedTournamentSessionsListData = tournamentSessionsListData?.length > 0 ? tournamentSessionsListData : [undefined]
      return updatedTournamentSessionsListData
    }
    return gameSessionsList?.pages?.flatMap((page) => page?.records) || []
  }, [isTournament, tournamentSessionsList, gameSessionsList])
  const totalSessionsCount = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages[0]?.total_records || 0
    }
    return gameSessionsList?.pages?.[0]?.sessionCount || 0
  }, [isTournament, tournamentSessionsList, gameSessionsList])
  const HomeDetailComponent = isLoading ? (
    <ShimmerCardLoader />
  ) : (
    <HomeDetailCard
      showTimePlayed={false}
      infoBoxes={sessionsInfoBoxData}
      showHomeDetailsContainer={false}
      customHomeDetailCardStyle={{ ...styles.Padding, ...{ marginTop: 32, width: '100%' } }}
      isTournament={isTournament}
      shouldShowInfoIcon={true}
    />
  )

  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading || isTournamentSessionsLoading) {
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && hasNextPage) || (!isTournamentSessionsLoading && hasNextTournamentPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, hasNextTournamentPage, isSessionsLoading, isTournamentSessionsLoading])

  useEffect(() => {
    screenNameRef.current = isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS
  }, [isTournament])

  return (
    <View style={styles.mainContainer}>
      <WebHeader title={isTournament ? 'Tournaments' : 'Cash Game Sessions'} shouldSHowBackButton={true} />
      <View style={styles.container}>
        <View style={styles.FilterContainer}>
          <FilterButtonsNew
            multiSelectAllowed={false}
            filters={[...adjustedFilters]}
            filterDetails={filterDetails}
            showViewAll={false}
            applyFilter={applyFilter}
            screenName={isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME}
          />
        </View>
      </View>
      <FlatList
        data={[STICKY_ELEMENT, ...gameSessionData]}
        renderItem={renderItem}
        estimatedItemSize={estimatedItemSize}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={renderItemSeperator}
        onEndReached={onEndReachedHandListing}
        ListHeaderComponent={renderSessionInfoComponent}
        contentContainerStyle={styles.FlatListContainer}
        onEndReachedThreshold={0.5}
        nestedScrollEnabled={true}
        stickyHeaderIndices={[1]}
        ListFooterComponent={renderFooterComponent}
        ListEmptyComponent={
          isSessionsLoading || isTournamentSessionsLoading ? (
            <ListShimmerCardLoader />
          ) : (
            <View>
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
