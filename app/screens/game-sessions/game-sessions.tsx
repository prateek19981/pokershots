import React, { useCallback, useEffect, useMemo } from 'react'
import { View, Text } from 'react-native'
import { styles } from './game-sessions.style'
import {
  ScreenHeader,
  FilterButtonsNew,
  HomeDetailCard,
  CustomLineChart,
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
  CashgameSessionsData,
  GetTopHandsResponse
} from './game-sessions.props'
import { ProfitLossHeader } from './chart-header/chart-header'
import { ToggleConstants, usePokerShotSummaryFilter } from '../pokershot-home/cash-section/use-poker-shot-summary-filter'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import {} from './game-sessions.props'
import { SessionData } from '../EVChartsScreen'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SortingFilterModal } from '../../components/sorting-filter-modal/sorting-filter-modal'
import { IFilterStoreType, useFilterSortingStore } from '../../store/filter-sorting-store'
import { Entypo, SimpleLineIcons } from '@expo/vector-icons'
import { ListShimmerCardLoader, ShimmerCardLoader } from '@poker-shots/components'
import { getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home'
import { APIResult } from '@poker-shots/types'
import moment from 'moment'

const INFO_BOX_HEIGHT = 78
const INFO_BOX_WIDTH = 170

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
  return (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Sessions (${sessionCount})`}</Text>
      <CustomTouchableOpacity onPress={showFilters}>
        <View style={[styles.FilterButton, isFilterActive && styles.ActiveFilterButton]}>
          <SimpleLineIcons
            name="equalizer"
            size={16}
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

const getFilterParams = (filterSortingDetails: IFilterStoreType) => {
  const { sortKey, order, stakes, gameType } = filterSortingDetails.getRequestParams()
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
  const { isTournament, tournamentSummaryData, preFillFilters } = route?.params || {}
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()
  const { filters, setFilterType, playerData, isLoading } = usePokerShotSummaryFilter({
    defaultSelection: preFillFilters.filterType,
    defaultStartDate: preFillFilters.startDate,
    defaultEndDate: preFillFilters.endDate
  })

  const sessionsInfoBoxData = isTournament
    ? getTournamentInfoBoxData(tournamentSummaryData, INFO_BOX_HEIGHT, INFO_BOX_WIDTH, styles.InfoBoxTitle, styles.InfoBoxValue)
    : getCashInfoBoxData(playerData, INFO_BOX_HEIGHT, INFO_BOX_WIDTH, styles.InfoBoxTitle, styles.InfoBoxValue)
  const filterParams = useMemo(() => getFilterParams(filterSortingDetails), [filterSortingDetails])

  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
      user_id: AppConfig.userId,
      offset: pageParam,
      limit: 10,
      minigames_type_id: ['all'],
      ...filterParams
    })
    return result?.msg[0] as CashgameSessionsData
  }

  const fetchTournamentSessions = async ({ pageParam }): Promise<TournamentSessionsData> => {
    const result = await Api.getTournamentSessions({
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
      user_id: 4045271,
      from: 0,
      size: 100,
      buy_in_range: ['all'],
      minigames_type_id: ['all']
      // offset: pageParam,
      // limit: 10,
      // ...filterParams
    })
    return result?.msg[0] as TournamentSessionsData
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
      const totalCount = lastPage?.rec_count
      const nextOffset = allPages?.flatMap((page) => page?.record).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: isTournament
  })

  const fetchTopHands = async (): Promise<GetTopHandsResponse> => {
    const result = await Api.getTopHands({
      minigame_type_id: 1,
      order: 'desc',
      period: '180',
      size: 100,
      sortKey: 'win',
      user_id: AppConfig.userId
    })
    return result?.msg?.[0] as GetTopHandsResponse
  }

  const { data: topHandsData, isLoading: isTopHandsLoading } = useQuery<GetTopHandsResponse>({
    queryKey: ['cashgame-top-hands'],
    queryFn: fetchTopHands
  })

  const adjustedFilters = useMemo(() => {
    const baseFilters = FILTERS

    if (preFillFilters.filterType !== 'custom') {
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

  useEffect(() => {
    // Change the filter details when the component loads
    if (preFillFilters.filterType === 'monthly' || preFillFilters.filterType === 'last_month') {
      applyFilter({ weekly: true })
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
    (data) => () => {
      navigation.navigate(ScreensMap.SessionDetails.name, { isTournament, sessionData: JSON.stringify(data) })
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

  const renderItem = ({ item }: { item: SessionData }): React.ReactElement => (
    <View style={styles.ListComponent}>
      {!!item && (
        <SessionListingCard
          data={isTournament ? item?._source : item}
          isTournament={isTournament}
          onItemPresss={onSessionListItemPressed(item)}
        />
      )}
    </View>
  )

  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperator} />

  const graphDataSet = useMemo(
    () => ({
      datasets: [
        {
          data: topHandsData?.topHands?.map((tophand) => parseInt(tophand.win)) ?? [],
          color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`, // Blue Line
          strokeWidth: 1
        },
        {
          data: topHandsData?.topHands?.map((tophand) => tophand.profit_loss) ?? [],
          color: (opacity = 1) => `rgba(255, 0, 0, ${opacity})`, // Red Line
          strokeWidth: 1
        }
      ],
      labels: topHandsData?.topHands?.map((_, index) => `${index}`) ?? []
    }),
    [topHandsData]
  )

  const gameSessionData = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages.flatMap((page) => page?.record) || []
    }
    return gameSessionsList?.pages.flatMap((page) => page?.records) || []
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  const totalSessionsCount = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages?.[0]?.rec_count || 0
    }
    return gameSessionsList?.pages?.[0]?.sessionCount || 0
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  const HomeDetailComponent = isLoading ? (
    <ShimmerCardLoader />
  ) : (
    <HomeDetailCard showTimePlayed={false} infoBoxes={sessionsInfoBoxData} showHomeDetailsContainer={false} />
  )

  const ChartComponent = isTopHandsLoading ? (
    <ShimmerCardLoader />
  ) : (
    <CustomLineChart datasets={graphDataSet.datasets} labels={graphDataSet.labels} withShadow={true} />
  )

  const renderEmptyComponent = useCallback(() => {
    if (!isSessionsLoading || !isTournamentSessionsLoading) {
      return <View />
    }
  }, [])

  const renderListHeaderComponents = () => (
    <>
      <View style={styles.FilterContainer}>
        <FilterButtonsNew filters={adjustedFilters} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
      </View>
      {HomeDetailComponent}
      {/* <ProfitLossHeader isTournament={isTournament} /> */}
      {/* {ChartComponent} */}
      <MyCustomHeader
        sessionCount={totalSessionsCount}
        filterCount={filterSortingDetails?.numberOfFilters?.()}
        showFilters={filterSortingDetails.showFilters}
      />
    </>
  )

  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading || isTournamentSessionsLoading) {
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && hasNextPage) || (!isTournamentSessionsLoading && hasNextTournamentPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, hasNextTournamentPage, isSessionsLoading, isTournamentSessionsLoading])

  const HandListingComponent = (
    <CustomFlashList
      data={gameSessionData}
      renderItem={renderItem}
      estimatedItemSize={150}
      keyExtractor={(_, index) => index.toString()}
      ItemSeparatorComponent={renderItemSeperator}
      onEndReached={onEndReachedHandListing}
      contentContainerStyle={styles.FlatListContainer}
      onEndReachedThreshold={0.5}
      nestedScrollEnabled={true}
      ListHeaderComponent={renderListHeaderComponents}
      ListEmptyComponent={renderEmptyComponent}
      ListFooterComponent={renderFooterComponent}
    />
  )

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={isTournament ? 'Tournament Sessions' : 'Cash Game Sessions'} />
      {HandListingComponent}
      <SortingFilterModal
        isVisible={filterSortingDetails.isVisible}
        filterDetails={filterSortingDetails}
        onModalClose={filterSortingDetails.hideFilters}
      />
    </View>
  )
}
