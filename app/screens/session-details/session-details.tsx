import React, { ReactElement, useCallback, useMemo } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { styles } from './session-details.style'
import { ScreenHeader, CustomLineChart, SessionListingCard, CustomFlashList, HandListingCard } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { HandDetailsResponse, HandRecord } from './session-details.prop'
import { ProfitLossHeader } from '../game-sessions/chart-header/chart-header'
import { useNavigation, useRoute } from '@react-navigation/native'
import { GetTopHandsResponse } from '../game-sessions/game-sessions.props'
import { transformCardMapping } from '@poker-shots/utils'
import { useSelectionModal } from './selection-modal'
import { AntDesign } from '@expo/vector-icons'
import { ListShimmerCardLoader } from '@poker-shots/components'
import { ProfitLossChart } from '../game-sessions/profit-loss-charts'

const HAND_SESSION_ITEM_HEIGHT = 178

const transformHandData = (item: HandRecord) => ({
  handId: String(item._source?.hand_id),
  startDateTime: item._source?.hand_start_time,
  playerCards: transformCardMapping(item._source?.player_cards?.split(',')),
  tableCards: transformCardMapping(item._source?.community_cards?.split(',')),
  tableRitCards: [],
  doubleBoardCards: [],
  winLoss: parseFloat(item._source?.profit_loss),
  bigBlind: item._source?.big_blind,
  splashAmount: item._source?.splash_amount,
  megaSplashDropped: item._source?.mega_splash_dropped,
  bombAnte: item._source?.bomb_ante,
  isBombPot: item._source?.is_bomb_pod
})

interface SessionDetailsParams {
  params: { isTournament: boolean; sessionData: string }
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
  const route = useRoute() as SessionDetailsParams
  const { isTournament, sessionData: stringifiedSessionData } = route.params || {}
  const navigation = useNavigation()

  const sessionData = JSON.parse(stringifiedSessionData) || {}

  // Hand List API call
  const fetchHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getHandsList({
      user_id: AppConfig.userId,
      session_id: sessionData?.session_id,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      ...sortingParams
    })
    return result?.msg?.[0] as HandDetailsResponse
  }

  const {
    data: handsListPages,
    isLoading: isHandsListLoading,
    fetchNextPage,
    hasNextPage,
    isError,
    refetch
  } = useInfiniteQuery({
    queryKey: [`cashgame-hand-list-${sessionData?.session_id}`, selectedValue],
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
      tournament_id: 1911153,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      ...sortingParams
    })
    return result?.msg?.[0] || []
  }

  //TODO: API not working from BE
  const {
    data: tournamentHandsListPages,
    isLoading: isTournamentHandsListLoading,
    fetchNextPage: fetchTournamentNextPage,
    hasNextPage: hasTournamentNextPage
  } = useInfiniteQuery({
    queryKey: [`tournament-hand-list-${sessionData?.session_id}`, selectedValue],
    queryFn: ({ pageParam = 0 }) => fetchTournamentHandsList({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.rec_count
      const nextOffset = allPages?.flatMap((page) => page.record).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: !!isTournament
  })

  // const handsListData = useMemo(() => handsListPages?.pages.flatMap((page) => page?.record) || [], [handsListPages])
  // const totalHandsCount = useMemo(() => handsListPages?.pages?.[0]?.rec_count || '', [handsListPages])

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

  const onHandItemPressed = useCallback(() => {
    // Navigate to hand info screen
  }, [])
  const onHandPlayPressed = useCallback(({ index, hands, tableId, gameName, miniGamesTypeId }) => {
    // Navigate to hand player screen
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: hands, isAPIHandHistory: true, tableId, gameName, miniGamesTypeId })
  }, [])

  const renderHandItem = useCallback(({ item }: { item: HandRecord }): React.ReactElement => {
    if (!item) return <></>

    const handData = transformHandData(item)
    return (
      <View style={styles.HandListItem}>
        <HandListingCard
          data={handData}
          showHandPlayIcon={true}
          onItemPress={onHandItemPressed}
          onHandPlayPress={() => onHandPlayPressed({ index: item._index, hands: handsListData })}
        />
      </View>
    )
  }, [])

  const ListHeader = ({ count }): ReactElement => (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Hands ${count ? `( ${count} )` : ''}`}</Text>
      <TouchableOpacity onPress={openModal}>
        <View style={styles.FilterButton}>
          <Text style={styles.FilterTitle}>{FILTER_MODAL_OPTIONS.find((el) => el.value === selectedValue)?.label}</Text>
          <AntDesign size={16} name="down" />
        </View>
      </TouchableOpacity>
    </View>
  )

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isHandsListLoading) {
      fetchNextPage()
    }
  }

  const renderEmptyComponent = useCallback(() => {
    if (!isHandsListLoading) {
      return (
        <View>
          <Text>No Hand History</Text>
        </View>
      )
    }
  }, [])

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading) {
      return <ListShimmerCardLoader />
    }
    if (!isHandsListLoading && hasNextPage) return <ListShimmerCardLoader />
  }, [hasNextPage, isHandsListLoading])

  const renderListHeaderComponents = () => (
    <>
      <View style={styles.SessionContainer}>
        {!!sessionData && <SessionListingCard data={isTournament ? sessionData?._source : sessionData} isTournament={isTournament} />}
      </View>
      <ProfitLossChart sessionId={sessionData?.session_id} isTournament={isTournament} />
      <ListHeader count={totalHandsCount} />
    </>
  )

  const HandsListingContainer = (
    <CustomFlashList
      estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
      data={handsListData}
      renderItem={renderHandItem}
      onEndReached={onEndReachedHandListing}
      onEndReachedThreshold={0.5}
      keyExtractor={(item, index): string => `${item?._index}_${index}`}
      contentContainerStyle={styles.FlatListContainer}
      ListHeaderComponent={renderListHeaderComponents}
      nestedScrollEnabled={true}
      ListEmptyComponent={renderEmptyComponent}
      ListFooterComponent={renderFooterComponent}
    />
  )

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={'Sessions Details'} />
      {HandsListingContainer}
      {ModalComponent}
    </View>
  )
}
