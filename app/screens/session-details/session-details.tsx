import React, { ReactElement, useCallback, useMemo, useState } from 'react'
import { View, Text, FlatList } from 'react-native'
import { styles } from './session-details.style'
import { ScreenHeader, SessionListingCard, CustomFlashList, HandListingCard, CustomTouchableOpacity } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery } from '@tanstack/react-query'
import { HandDetailsResponse, HandRecord } from './session-details.prop'
import { useRoute } from '@react-navigation/native'
import { useNavigation } from '@react-navigation/native'
import { getIsWeb, transformCardMapping } from '@poker-shots/utils'
import { useSelectionModal } from './selection-modal'
import { AntDesign } from '@expo/vector-icons'
import { ScreensMap, RootStackParamList } from '@poker-shots/constants'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ListShimmerCardLoader } from '@poker-shots/components'
import { ProfitLossChart } from '../game-sessions/profit-loss-charts'
import { GAME_TYPES } from '../analyse-tagged-hands/analyse-tagged-hands.props'
import { GA_SCREEN_NAMES } from '../../utils/ga-events'
import { EmptyState } from '../../components/empty-state'

const HAND_SESSION_ITEM_HEIGHT = 178

const transformHandData = (item: HandRecord) => ({
  sessionId: item._source.session_id,
  handId: String(item._source?.hand_id),
  startDateTime: item._source?.hand_start_time,
  playerCards: transformCardMapping(item._source?.player_cards),
  tableCards: transformCardMapping(item._source?.community_cards),
  tableRitCards: transformCardMapping(item._source?.community_cards_rit),
  tableRit2Cards: transformCardMapping(item._source?.community_cards_rit2),
  doubleBoardCards: [],
  winLoss: item._source?.profit_loss,
  bigBlind: item._source?.big_blind,
  splashAmount: item._source?.splash_amount,
  megaSplashDropped: item._source?.mega_splash_dropped,
  bombAnte: item._source?.bomb_ante,
  isHandTagged: item._source?.is_hand_tagged,
  isBombPot: item._source?.is_bomb_pod,
  is_tournament: item._source?.is_tournament,
  profit_loss_bb: item._source?.profit_loss_bb,
  hand_features: item._source?.hand_features
})

interface SessionDetailsParams {
  params: {
    isTournament: boolean
    sessionData: string
    start_date: string
    end_date: string
    sessionEndTime?: number
    tounamentSessionId?: string
    tounamentSessionData?: any
  }
}

const FILTER_MODAL_OPTIONS = [
  { label: 'Latest to oldest', value: 'LATEST_TO_OLDEST' },
  { label: 'Oldest to latest', value: 'OLDEST_TO_LATEST' },
  { label: 'Winnings: Max to Min', value: 'WINNING_MAX_TO_MIN' },
  { label: 'Winnings: Min to Max', value: 'WINNING_MIN_TO_MAX' }
]

const getSortingParams = (selectedValue) => {
  switch (selectedValue) {
    case 'LATEST_TO_OLDEST':
      return {
        sortKey: 'hand_start_time',
        order: 'desc'
      }
    case 'OLDEST_TO_LATEST':
      return {
        sortKey: 'hand_start_time',
        order: 'asc'
      }
    case 'WINNING_MIN_TO_MAX':
      return {
        sortKey: 'profit_loss',
        order: 'asc'
      }
    case 'WINNING_MAX_TO_MIN':
      return {
        sortKey: 'profit_loss',
        order: 'desc'
      }
    default:
      return {
        sortKey: 'hand_start_time',
        order: 'desc'
      }
  }
}

const HANDS_PAGE_SIZE = 10

export const SessionDetails: React.FC = () => {
  const { selectedValue, ModalComponent, openModal } = useSelectionModal({ options: FILTER_MODAL_OPTIONS, title: 'Select to Sort' })

  const isFilterChanged = JSON.stringify(selectedValue) !== JSON.stringify('LATEST_TO_OLDEST')

  const route = useRoute() as SessionDetailsParams
  const [isEVchartClicked, setIsEVchartClicked] = useState(false)
  const {
    isTournament,
    sessionData: stringifiedSessionData = '',
    start_date,
    end_date,
    sessionEndTime,
    tounamentSessionData,
    tounamentSessionId
  } = route.params || {}

  const [isExpanded, setIsExpanded] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(false)
  const isWeb = getIsWeb()
  type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>
  const navigation = useNavigation<NavigationType>()

  const sessionData = stringifiedSessionData === '' ? '' : JSON.parse(stringifiedSessionData) || {}
  const updatedSessionData = sessionData || tounamentSessionData

  const screenName = isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS

  // Hand List API call
  const fetchHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getHandsList({
      user_id: AppConfig.userId,
      session_id: updatedSessionData?.session_id,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      session_end_time: updatedSessionData?.session_end_time || Date.now(),
      ...sortingParams
    })
    return result?.msg?.[0] as HandDetailsResponse
  }

  const {
    data: handsListPages,
    isLoading: isHandsListLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery({
    queryKey: [`cashgame-hand-list-${updatedSessionData?.session_id}`, selectedValue],
    queryFn: ({ pageParam = 0 }) => fetchHandsList({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.rec_count
      const nextOffset = allPages?.flatMap((page) => page.record).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: !isTournament
  })
  const fetchTournamentHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getTournamentHandDetails({
      user_id: AppConfig.userId,
      tournament_id: updatedSessionData?.tournament_id || tounamentSessionId,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      ...sortingParams
    })
    return result?.msg?.[0] || []
  }

  const tournamentSessionId = tounamentSessionId || updatedSessionData?.tournament_id
  const {
    data: tournamentHandsListPages,
    isLoading: isTournamentHandsListLoading,
    fetchNextPage: fetchTournamentNextPage,
    hasNextPage: hasTournamentNextPage
  } = useInfiniteQuery({
    queryKey: [`tournament-hand-list-${tournamentSessionId}`, selectedValue],
    queryFn: ({ pageParam = 0 }) => fetchTournamentHandsList({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.rec_count
      const nextOffset = allPages?.flatMap((page) => page.record).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: !!isTournament
  })
  const handsListData = useMemo(() => {
    if (isTournament) {
      return tournamentHandsListPages?.pages.flatMap((page) => page?.record) || []
    }
    return handsListPages?.pages.flatMap((page) => page?.record) || []
  }, [isTournament, tournamentHandsListPages, handsListPages])

  const totalHandsCount = useMemo(() => {
    if (isTournament) {
      return tournamentHandsListPages?.pages?.[0]?.rec_count || ''
    }
    return handsListPages?.pages?.[0]?.rec_count || ''
  }, [isTournament, tournamentHandsListPages, handsListPages])

  const selectedGameType = isTournament ? GAME_TYPES.TOURNAMENT : GAME_TYPES.CASH_GAME

  // const renderHandItem = useCallback(
  //   (data, isDataFetching) =>
  //     ({ item, index }: { item: HandRecord; index: number }): React.ReactElement => {
  //       const isLastItem =
  //       return (
  //         <View style={[styles.HandListItem, isLastItem && !isDataFetching && styles.LastItemContainer]}>
  //           <HandListingCard
  //             data={handData}
  //             isWeb={isWeb}
  //             isTournament={isTournament}
  //             selectedGameType={selectedGameType}
  //             screenName={screenName}
  //           />
  //         </View>
  //       )
  //     },
  //   []
  // )

  const ListHeader = ({ count }): ReactElement => (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Hands ${count ? `(${count})` : ''}`}</Text>
      <CustomTouchableOpacity onPress={openModal}>
        <View style={[styles.FilterButton, isFilterChanged && styles.ActiveFilterButton]}>
          <Text style={[styles.FilterTitle, isFilterChanged && styles.ActiveFilterText]}>
            {FILTER_MODAL_OPTIONS.find((el) => el.value === selectedValue)?.label}
          </Text>
          <AntDesign size={16} name="down" />
        </View>
      </CustomTouchableOpacity>
    </View>
  )

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isHandsListLoading) {
      fetchNextPage()
    } else if (hasTournamentNextPage && !isTournamentHandsListLoading) {
      fetchTournamentNextPage()
    }
  }

  const renderEmptyComponent = useCallback(() => {
    if (!isHandsListLoading && !isTournamentHandsListLoading) {
      return (
        <View>
          <Text>No Hand History</Text>
        </View>
      )
    }
  }, [])

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading || isTournamentHandsListLoading) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if ((!isHandsListLoading && hasNextPage) || (!isTournamentHandsListLoading && hasTournamentNextPage)) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if ((!isHandsListLoading && !hasNextPage) || (!isTournamentHandsListLoading && !hasTournamentNextPage)) {
      setIsDataLoading(false)
    }
  }, [hasNextPage, isHandsListLoading, hasTournamentNextPage, isTournamentHandsListLoading])

  const onClickShrink = (data) => {
    setIsEVchartClicked(data)
  }

  const onClickExpanded = (value, isEvChart, graphType, isBBToggled) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      sessionId: updatedSessionData?.session_id,
      tournamentId: updatedSessionData?.tournament_id || tounamentSessionId,
      isHands: true,
      startDate: start_date,
      endDate: end_date,
      isTournament,
      handsCount: totalHandsCount || 0,
      setIsExpanded,
      isBBToggled,
      shouldShowHandsLabel: true,
      isEVchartClicked: isEvChart,
      onClickShrink,
      sessionEndTime,
      graphType: 'hands',
      tooltipLabelKey: 'session_detail'
    })
    setIsExpanded(value)
  }

  // const renderListHeaderComponents = () => (
  //   <>
  //     <ListHeader count={totalHandsCount} />
  //   </>
  // )

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'header':
        return (
          <>
            <View style={styles.SessionContainer}>
              {!!updatedSessionData && <SessionListingCard data={updatedSessionData} isTournament={isTournament} />}
            </View>
            {!isTournament && (
              <ProfitLossChart
                sessionId={updatedSessionData?.session_id}
                tournamentId={updatedSessionData?.tournament_id}
                isTournament={isTournament}
                handsCount={totalHandsCount || 0}
                isHands={true}
                shouldShowHandsLabel={true}
                startDate={start_date}
                endDate={end_date}
                isExpanded={false}
                onHandleExpand={onClickExpanded}
                isEVchartClicked={isEVchartClicked}
                sessionEndTime={sessionEndTime}
                graphType="hands"
                screenName={isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS}
                tooltipLabelKey="session_detail"
                isSessionDetails={true}
                toolTipContainerStyle={{ width: 220, maxHeight: 147, left: 87 }}
              />
            )}
          </>
        )

      case 'stickyHeader':
        return <ListHeader count={totalHandsCount} />

      case 'hands':
        return (
          <CustomFlashList
            data={handsListData}
            renderItem={({ item: sessionItem, index }) => {
              if (!sessionItem) return null
              const handData = transformHandData(sessionItem)
              return (
                <View key={index} style={styles.HandListItem}>
                  <HandListingCard
                    data={handData}
                    isWeb={isWeb}
                    isTournament={isTournament}
                    selectedGameType={selectedGameType}
                    screenName={screenName}
                  />
                </View>
              )
            }}
            keyExtractor={(item, index) => `${item?.handId}_${index}`}
            contentContainerStyle={styles.ListComponent}
            ListEmptyComponent={
              isHandsListLoading || isTournamentHandsListLoading ? (
                <ListShimmerCardLoader />
              ) : (
                <View style={styles.EmptyListContainer}>
                  <EmptyState
                    message="No Hands data are available"
                    subMessage="Try adjusting the date range to explore your stats"
                    emptyStateIcon="session_and_hands_empty"
                  />
                </View>
              )
            }
          />
        )

      default:
        return null
    }
  }

  const HandsListingContainer = (
    <FlatList
      data={[{ type: 'header' }, { type: 'stickyHeader' }, { type: 'hands' }]}
      renderItem={renderItem}
      onEndReached={onEndReachedHandListing}
      onEndReachedThreshold={0.5}
      keyExtractor={(item, index): string => `${item?._index}_${index}`}
      contentContainerStyle={styles.FlatListContainer}
      stickyHeaderIndices={[1]}
      nestedScrollEnabled={true}
      ListEmptyComponent={renderEmptyComponent}
      ListFooterComponent={renderFooterComponent}
    />
  )

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={isTournament ? 'Tournament Details' : 'Sessions Details'} />
      {HandsListingContainer}
      {ModalComponent}
    </View>
  )
}
