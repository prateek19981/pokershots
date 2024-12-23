import React, { useCallback, useEffect, useMemo } from 'react'
import { View, ScrollView, Text } from 'react-native'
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
import { useQuery } from '@tanstack/react-query'
import { kConverter } from '../pokershot-home/cash-section/cash-section-props'
import { CashgameSessionsData, GetTopHandsResponse } from './game-sessions.props'
import { SessionData } from '../EVChartsScreen'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ListShimmerCardLoader } from '../session-details'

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

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>

export const GameSessions: React.FC = () => {
  const navigation = useNavigation<NavigationType>()
  const { setFilterType, playerData, isLoading } = usePokerShotSummaryFilter({ defaultSelection: ToggleConstants.weekly })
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

  // Game sessions API call
  const fetchCashgameSessions = async (): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      minigames_type_id: ['all'],
      start_date: '2024-7-1',
      end_date: '2024-07-31',
      user_id: 4045271,
      offset: 0,
      limit: 100,
      sortKey: 'session_start_time',
      order: 'desc',
      filter: { name: 'stakes', value: ['all'] }
    })
    return result?.msg[0] as CashgameSessionsData
  }

  const { data: gameSessionsList, isLoading: isSessionsLoading } = useQuery<CashgameSessionsData>({
    queryKey: ['cashgame-sessions'],
    queryFn: fetchCashgameSessions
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

  const renderItem = ({ item }: { item: SessionData }): React.ReactElement => (
    <SessionListingCard data={item} onItemPresss={onSessionListItemPressed(item)} />
  )
  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperator} />

  const MyCustomHeader = ({ count }: { count?: number }): React.ReactElement => (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Sessions (${count})`}</Text>
    </View>
  )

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

  const HomeDetailComponent = isLoading
    ? (
      <ShimmerCardLoader />
    )
    : (
      <View>
        <HomeDetailCard showFullCard={false} infoBoxes={getInfoBoxData(playerData)} />
      </View>
    )

  const ChartComponent = isTopHandsLoading
    ? (
      <ShimmerCardLoader />
    )
    : (
      <CustomLineChart datasets={graphDataSet.datasets} labels={graphDataSet.labels} withShadow={true} />
    )

  const HandListingComponent = isSessionsLoading
    ? (
      <ListShimmerCardLoader />
    )
    : (
      <CustomFlashList
        data={gameSessionsList?.records}
        renderItem={renderItem}
        estimatedItemSize={150}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={renderItemSeperator}
        containerStyle={styles.ListComponent}
        ListHeaderComponent={<MyCustomHeader count={gameSessionsList?.records.length} />}
      />
    )

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={'Cash Game Sessions'} />
      <ScrollView>
        <View style={styles.FilterContainer}>
          <FilterButtonsNew filters={FILTERS} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
        </View>
        {HomeDetailComponent}
        <ProfitLossHeader />
        {ChartComponent}
        {HandListingComponent}
      </ScrollView>
    </View>
  )
}
