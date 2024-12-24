import React, { useCallback, useEffect, useMemo } from 'react'
import { View, Text } from 'react-native'
import { styles } from './game-sessions.style'
import {
  ScreenHeader,
  FilterButtonsNew,
  HomeDetailCard,
  CustomLineChart,
  SessionListingCard,
  CustomFlashList
} from '@poker-shots/components'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { defaultFilterDetails, FilterStore, IFilterDetails } from './game-sessions.props'
import { ProfitLossHeader } from './chart-header/chart-header'
import { ToggleConstants, usePokerShotSummaryFilter } from '../pokershot-home/cash-section/use-poker-shot-summary-filter'
import { colors } from '@poker-shots/theme'
import { ShimmerCardLoader } from '../pokershot-home/cash-section/cash-section'
import { Api } from '@poker-shots/services'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { kConverter } from '../pokershot-home/cash-section/cash-section-props'
import { CashgameSessionsData, GetTopHandsResponse } from './game-sessions.props'
import { SessionData } from '../EVChartsScreen'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ListShimmerCardLoader } from '../session-details'
import { SortingFilterModal } from '../../components/sorting-filter-modal/sorting-filter-modal'
import { IFilterStoreType, useFilterSortingStore } from '../../store/filter-sorting-store'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Entypo, SimpleLineIcons } from '@expo/vector-icons'

const FILTERS = [
  { title: 'Today', key: 'today', enabled: true, order: 1 },
  { title: 'Yesterday', key: 'yesterday', enabled: true, order: 2 },
  { title: 'Current Week', key: 'current_week', enabled: true, order: 3 },
  { title: 'Last Week', key: 'last_week', enabled: true, order: 4 }
]

const useFilterStore = create<FilterStore>()(
  immer((set) => ({
    filterDetails: defaultFilterDetails,
    applyFilter: (filter: Partial<IFilterDetails>) =>
      set((state) => {
        state.filterDetails = {
          filterToday: false,
          filterYesterday: false,
          filterCurrentWeek: false,
          filterLastWeek: false,
          filterCustom: false,
          ...filter
        }
      })
  }))
)

const MyCustomHeader = ({ sessionCount, filterCount = 0, showFilters }: { sessionCount?: number; filterCount?: number; showFilters?: () => void }): React.ReactElement => {
  const isFilterActive = filterCount > 0
  return <View style={styles.HeaderContainer}>
    <Text style={styles.HeaderTitle}>{`Sessions (${sessionCount})`}</Text>
    <TouchableOpacity onPress={showFilters}>
      <View style={[styles.FilterButton, isFilterActive && styles.ActiveFilterButton]}>
        <SimpleLineIcons name='equalizer' size={16} style={[styles.FilterEqualizerButton, isFilterActive && styles.ActiveFilterEqualizerButton]} />
        {isFilterActive && <View style={styles.FilterCountContainer}>
          <Text style={styles.FilterCountText}>{filterCount}</Text>
        </View>}
        <Text style={[styles.FilterLabel, isFilterActive && styles.ActiveFilterLabel]}>Filter</Text>
        {isFilterActive && <Entypo name='circle-with-cross' size={20} style={styles.CrossIcon} />}
      </View>
    </TouchableOpacity>
  </View>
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

export const GameSessions: React.FC = () => {
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()
  const { filters, setFilterType, playerData, isLoading } = usePokerShotSummaryFilter({ defaultSelection: ToggleConstants.weekly })
  const getInfoBoxData = useCallback(
    (data) => [
      { title: 'Sessions Played', value: data?.sessionCount, backgroundColor: colors.palette.purpleAFF },
      {
        title: 'Top Hand',
        value: data?.topHand?.player_cards,
        chipContent: kConverter(data?.topHand),
        isTopHand: true,
        backgroundColor: colors.palette.green9B0
      },
      { title: 'Hands Played', value: `${data?.totalHands}+`, backgroundColor: colors.palette.yellowFAF },
      {
        title: 'Win Rate',
        value: typeof data?.winRate === 'number' ? `${Math.round(data?.winRate)} BB` : data?.winRate,
        backgroundColor: colors.palette.redFFC
      }
    ],
    []
  )
  const filterParams = useMemo(() => getFilterParams(filterSortingDetails), [filterSortingDetails])

  // Game sessions API call
  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {

    const result = await Api.getCashgameSessions({
      start_date: '',
      end_date: '',
      user_id: 4045271,
      offset: pageParam,
      limit: 10,
      ...filterParams
    })
    return result?.msg[0] as CashgameSessionsData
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
      const nextOffset = allPages?.flatMap(page => page.records).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0
  })

  // Top hands API call
  const fetchTopHands = async (): Promise<GetTopHandsResponse> => {
    const result = await Api.getTopHands({
      minigame_type_id: 1,
      order: 'desc',
      period: '180',
      size: 100,
      sortKey: 'win',
      user_id: 4045271
    })
    return result?.msg?.[0] as GetTopHandsResponse
  }

  const { data: topHandsData, isLoading: isTopHandsLoading } = useQuery<GetTopHandsResponse>({
    queryKey: ['cashgame-top-hands'],
    queryFn: fetchTopHands
  })

  const { filterDetails, applyFilter } = useFilterStore()

  useEffect(() => {
    const selectedFilter: any = Object.entries(filterDetails)
      .filter(([key, value]) => value === true) // Filter key-value pairs where value is true
      .map(([key]) => key) // Extract the keys
      .join(', ')

    setFilterType(selectedFilter)
  }, [filterDetails])

  const onSessionListItemPressed = useCallback(
    (data) => () => {
      navigation.navigate(ScreensMap.SessionDetails.name, { sessionData: JSON.stringify(data) })
    },
    []
  )

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isSessionsLoading) {
      fetchNextPage()
    }
  }

  const renderItem = ({ item }: { item: SessionData }): React.ReactElement => (
    <View style={styles.ListComponent}>
      {!!item && <SessionListingCard data={item} onItemPresss={onSessionListItemPressed(item)} />}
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
  const gameSessionData = useMemo(() => (gameSessionsList?.pages.flatMap((page) => page?.records) || []), [gameSessionsList])
  const totalSessionsCount = useMemo(() => (gameSessionsList?.pages?.[0]?.sessionCount || 0), [gameSessionsList])

  const HomeDetailComponent = isLoading
    ? (
      <ShimmerCardLoader />
    )
    : (
      <HomeDetailCard showFullCard={false} infoBoxes={getInfoBoxData(playerData)} />
    )

  const ChartComponent = isTopHandsLoading
    ? (
      <ShimmerCardLoader />
    )
    : (
      <CustomLineChart datasets={graphDataSet.datasets} labels={graphDataSet.labels} withShadow={true} />
    )

  const renderListHeaderComponents = () => <>
    <FilterButtonsNew filters={FILTERS} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
    {HomeDetailComponent}
    <ProfitLossHeader />
    {ChartComponent}
    <MyCustomHeader sessionCount={totalSessionsCount} filterCount={filterSortingDetails?.numberOfFilters?.()} showFilters={filterSortingDetails.showFilters} />
  </>

  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading) {
      return <ListShimmerCardLoader />
    }
    if (!isSessionsLoading && hasNextPage) return (
      <ListShimmerCardLoader />
    )
  }, [hasNextPage, isSessionsLoading])

  const HandListingComponent = <CustomFlashList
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
    ListFooterComponent={renderFooterComponent}
  />

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={'Cash Game Sessions'} />
      {HandListingComponent}
      <SortingFilterModal isVisible={filterSortingDetails.isVisible} filterDetails={filterSortingDetails} onModalClose={filterSortingDetails.hideFilters} />
    </View >
  )
}
