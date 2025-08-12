import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text, FlatList } from 'react-native'
import { styles } from './ev-chart.styles'
import {
  ScreenHeader,
  FilterButtonsNew,
  HomeDetailCard,
  SessionListingCard,
  CustomFlashList,
  CustomTouchableOpacity
} from '@poker-shots/components'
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
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SortingFilterModal } from '../../components/sorting-filter-modal/sorting-filter-modal'
import { IFilterStoreType, useFilterSortingStore } from '../../store/filter-sorting-store'
import { Entypo, SimpleLineIcons } from '@expo/vector-icons'
import { ListShimmerCardLoader, ShimmerCardLoader } from '@poker-shots/components'
import { getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home'
import { ProfitLossChart } from './../game-sessions/profit-loss-charts'
import moment from 'moment'
import { Device } from '@poker-shots/utils'
import { Shadow } from 'react-native-shadow-2'
import { colors } from '@poker-shots/theme'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { EmptyState } from '../../components/empty-state'

const INFO_BOX_WIDTH = (Device.screenWidth - 48) / 2
const INFO_BOX_HEIGHT = 85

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
  showFilters
}: {
  sessionCount?: number
  filterCount?: number
  showFilters?: () => void
}): React.ReactElement => {
  const isFilterActive = filterCount > 0

  const onPressFilterButton = () => {
    if (showFilters) {
      showFilters()
      createGAEvent(GA_EVENT_NAMES.FILTER_BUTTON_CLICKED, { screenName: GA_SCREEN_NAMES.EV_CHART })
    }
  }

  return (
    <View style={[styles.HeaderContainer, styles.StickyHeader]}>
      <Text style={styles.HeaderTitle}>{`Sessions (${sessionCount})`}</Text>
      <CustomTouchableOpacity onPress={onPressFilterButton}>
        <View style={[styles.FilterButton, isFilterActive && styles.ActiveFilterButton]}>
          <SimpleLineIcons
            name="equalizer"
            size={15}
            style={[styles.FilterEqualizerButton, isFilterActive && styles.ActiveFilterEqualizerButton]}
          />
          {isFilterActive && (
            <View style={styles.FilterCountContainer}>
              <Text style={styles.FilterCountText}>{filterCount}</Text>
            </View>
          )}
          <Text style={[styles.FilterLabel, isFilterActive && styles.ActiveFilterLabel]}>Filter</Text>
          {isFilterActive && <Entypo name="circle-with-cross" size={20} style={styles.CrossIcon} />}
        </View>
      </CustomTouchableOpacity>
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
  const { isTournament } = route?.params || {}
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()
  const { filters, setFilterType, playerData, isLoading } = usePokerShotSummaryFilter()
  const sessionEndTime = playerData?.sessionEndTime
  const [isExpanded, setIsExpanded] = useState(false)
  const [isEVchartClicked, setIsEVchartClicked] = useState(false)
  const SHADOW_OFFSET_X = 20
  const SHADOW_OFFSET_Y = -15
  const SHADOW_RADIUS = 8
  const SHADOW_DISTANCE = 26

  const onClickShrink = (data) => {
    setIsEVchartClicked(data)
  }

  const onClickExpanded = (value, _data, type) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      startDate: filters.startDate,
      endDate: filters.endDate,
      isTournament,
      handsCount,
      isEVchartClicked,
      totalSessionsCount,
      setIsExpanded,
      isEvChartData: true,
      onClickShrink,
      sessionEndTime,
      tooltipLabelKey: 'ev_chart',
      graphType: type
    })
    setIsExpanded(value)
  }

  const filterParams = useMemo(() => getFilterParams(filterSortingDetails, isTournament), [filterSortingDetails])

  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      start_date: filters.startDate ?? filters.startDate,
      end_date: filters.endDate ?? filters.endDate,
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
      return baseFilters.filter((filter) => filter.key !== 'custom')
    }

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

  useEffect(() => {
    if (!filters.filterType.indexOf('month')) {
      applyFilter({ custom: true })
    } else {
      applyFilter({ [filters.filterType]: true })
    }
  }, [applyFilter])

  useEffect(() => {
    const selectedFilter = Object.entries(filterDetails)
      .reduce((acc: any, [key, value]) => {
        if (value === true) {
          acc.push(key)
        }
        return acc
      }, [])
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
  const keyExtractor = (item, index) => item?.id || index.toString()
  const renderItemSeparator = ({ leadingItem }) => {
    if (
      leadingItem?.type === 'chart' ||
      leadingItem?.type === 'header' ||
      leadingItem?.type === 'loading' ||
      leadingItem?.type === 'empty'
    ) {
      return null
    }
  }
  const renderEmptyComponent = useMemo(() => {
    if (isLoading) {
      return <ListShimmerCardLoader />
    }

    return (
      <View style={styles.EmptyListContainer}>
        <EmptyState
          message="No Sessions datassssss are available"
          subMessage="Try adjusting the date range to explore your stats"
          emptyStateIcon="session_and_hands_empty"
        />
      </View>
    )
  }, [isLoading])

  const onEndReachedHandListing = () => {
    if (isTournament && hasNextTournamentPage && !isTournamentSessionsLoading) {
      fetchNextTournamentPage()
    } else if (hasNextPage && !isSessionsLoading) {
      fetchNextPage()
    }
  }

  // Get original session data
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

  const gameSessionDataWithHeader = useMemo(() => {
    const chartItem = {
      id: 'chart-header',
      type: 'chart'
    }
    const { showFilters, numberOfFilters } = filterSortingDetails

    const headerItem = {
      id: 'sticky-header',
      type: 'header',
      sessionCount: totalSessionsCount,
      filterCount: numberOfFilters?.(),
      showFilters
    }

    return [chartItem, headerItem, ...gameSessionData]
  }, [gameSessionData, totalSessionsCount, filterSortingDetails])

  const renderItem = ({ item, index }) => {
    if (!item) {
      return (
        <View style={styles.ListComponent}>
          <EmptyState
            message="No Sessions data are available"
            subMessage="Try adjusting the date range to explore your stats"
            emptyStateIcon="session_and_hands_empty"
          />
        </View>
      )
    }
    if (item?.type === 'chart') {
      return (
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
          toolTipContainerStyle={styles.tooltipContainerMobile}
        />
      )
    }
    const { sessionCount, filterCount, showFilters } = item

    if (item?.type === 'header') {
      return <MyCustomHeader sessionCount={sessionCount} filterCount={filterCount} showFilters={showFilters} />
    }

    return (
      <View style={styles.ListComponent}>
        <SessionListingCard data={item} isTournament={isTournament} onItemPresss={onSessionListItemPressed(item, filters)} />
      </View>
    )
  }

  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperator} />

  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading || isTournamentSessionsLoading) {
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && hasNextPage) || (!isTournamentSessionsLoading && hasNextTournamentPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, hasNextTournamentPage, isSessionsLoading, isTournamentSessionsLoading])

  if (gameSessionDataWithHeader) {
    return (
      <View style={styles.mainContainer}>
        <ScreenHeader title={'EV Chart'} />
        <Shadow
          distance={SHADOW_DISTANCE}
          startColor={colors.palette.gray00}
          finalColor={colors.palette.white00}
          offset={[SHADOW_OFFSET_X, SHADOW_OFFSET_Y]}
          radius={SHADOW_RADIUS}
          style={styles.Width}
        >
          <View style={styles.FilterContainer}>
            <FilterButtonsNew
              filters={adjustedFilters}
              filterDetails={filterDetails}
              showViewAll={false}
              applyFilter={applyFilter}
              filterName={GA_FILTER_NAME.PERIOD}
              screenName={GA_SCREEN_NAMES.EV_CHART}
            />
          </View>
        </Shadow>

        <FlatList
          data={gameSessionDataWithHeader}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={renderItemSeparator}
          onEndReached={onEndReachedHandListing}
          contentContainerStyle={styles.FlatListContainer}
          onEndReachedThreshold={0.5}
          nestedScrollEnabled={true}
          stickyHeaderIndices={[1]}
          ListEmptyComponent={renderEmptyComponent}
          ListFooterComponent={renderFooterComponent}
        />

        <SortingFilterModal
          isVisible={filterSortingDetails.isVisible}
          filterDetails={filterSortingDetails}
          onModalClose={filterSortingDetails.hideFilters}
        />
      </View>
    )
  }
}
