import React, { ReactElement, useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text } from 'react-native'
import { styles } from './session-details.style'
import { CustomFlashList, HandListingCard, CustomTouchableOpacity } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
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
import WebHeader from '../../components/web-header'
import { HandInfo } from '../hand-info'
import { SessionHeader } from '../../components/session-header'
import { AnalyzedTaggedHandsFilterResponse } from '../analyse-tagged-hands/analyse-tagged-hands.props'
import WebModal from '../../components/web-modal'
import ReorderModal from '../analyse-tagged-hands/components/reorder-modal'
import { HandTaggingModal } from '../../components/hand-listing-card/hand-tagging-modal/hand-listing-modal.web'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal.web'
import { ScrollView } from 'react-native-gesture-handler'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'

const HAND_SESSION_ITEM_HEIGHT = 178

const transformHandData = (item: HandRecord) => ({
  sessionId: item._source.session_id,
  handId: String(item._source?.hand_id),
  startDateTime: item._source?.hand_start_time,
  playerCards: transformCardMapping(item._source?.player_cards),
  tableCards: transformCardMapping(item._source?.community_cards),
  tableRitCards: [],
  doubleBoardCards: [],
  winLoss: item._source?.profit_loss,
  bigBlind: item._source?.big_blind,
  splashAmount: item._source?.splash_amount,
  megaSplashDropped: item._source?.mega_splash_dropped,
  bombAnte: item._source?.bomb_ante,
  isHandTagged: item._source?.is_hand_tagged,
  isBombPot: item._source?.is_bomb_pod,
  is_tournament: item._source?.is_tournament
})

interface SessionDetailsParams {
  params: { isTournament: boolean; sessionData: string; start_date: string; end_date: string }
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
  const { isTournament, sessionData: stringifiedSessionData, start_date, end_date } = route.params || {}
  const [isExpanded, setIsExpanded] = useState(false)
  const [editingTag, setEditingTag] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const [handData, setHandData] = useState({})
  const [handId, setHandId] = useState()
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const isWeb = getIsWeb()
  type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>
  const navigation = useNavigation<NavigationType>()
  const [isFirstSelected, setIsFirstSelected] = useState(true)

  const sessionData = JSON.parse(stringifiedSessionData) || {}

  const screenName = isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS

  const closeModal = () => {
    setIsModalOpen(false)
  }
  const onOpenReorderModal = () => {
    setIsModalOpen(true)
    createGAEvent(GA_EVENT_NAMES.EDIT_REORDER_BUTTON_CLICKED, { screenName })
  }

  const onBookmarkClick = () => {
    setEditingTag(true)
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, { screenName })
  }

  const onUpdateIsEditingTag = () => {
    setEditingTag(false)
  }

  const onCloseIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(false)
  }

  const onUpdateIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(true)
  }

  const handleSaveBookmark = (isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
  }

  const onClickHandId = (handId) => {
    setHandId(handId)
  }

  // Hand List API call
  const fetchHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getHandsList({
      user_id: AppConfig.userId,
      session_id: sessionData?.session_id,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      session_end_time: Date.now(),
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

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const { data: tagsData, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: ['analyzed-tagged-hands-filters'],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const onClickHand = (data) => {
    setHandData(data)
    setIsFirstSelected(false)
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
  }

  const fetchTournamentHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getTournamentHandDetails({
      user_id: AppConfig.userId,
      tournament_id: sessionData?.tournament_id,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      ...sortingParams
    })
    return result?.msg?.[0] || []
  }

  const {
    data: tournamentHandsListPages,
    isLoading: isTournamentHandsListLoading,
    fetchNextPage: fetchTournamentNextPage,
    hasNextPage: hasTournamentNextPage
  } = useInfiniteQuery({
    queryKey: [`tournament-hand-list-${sessionData?.tournament_id}`, selectedValue],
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
      const tournamentData = tournamentHandsListPages?.pages.flatMap((page) => page?.record) || []
      if ((handData && Object.keys(handData).length === 0) || !handData || tournamentData.length === 0) {
        setHandData(tournamentData?.[0]?._source)
      }
      return tournamentData
    }
    const handsData = handsListPages?.pages.flatMap((page) => page?.record) || []
    if ((handData && Object.keys(handData).length === 0) || !handData || handsData.length === 0) {
      setHandData(handsData?.[0]?._source)
    }
    return handsData
  }, [isTournament, tournamentHandsListPages, handsListPages])

  useEffect(() => {
    if (handsListData.length > 0 && Object.keys(handData).length === 0) {
      setHandData(handsListData[0]._source)
    }
  }, [handsListData])

  const totalHandsCount = useMemo(() => {
    if (isTournament) {
      return tournamentHandsListPages?.pages?.[0]?.rec_count || ''
    }
    return handsListPages?.pages?.[0]?.rec_count || ''
  }, [isTournament, tournamentHandsListPages, handsListPages])

  const onHandItemPressed = useCallback(() => {
    // Navigate to hand info screen
    console.log('hand item press')
  }, [])

  const renderHandItem = useCallback(
    ({ item, index }: { item: HandRecord }): React.ReactElement => {
      console.log('inside render', index)
      if (!item) return <></>
      const handDataRecord = transformHandData(item)
      console.log({ handData })
      console.log({ item })
      const isSelected = isFirstSelected && index == 0 ? true : handData?.handId == item?._source?.hand_id
      return (
        <View style={styles.HandListItem}>
          <HandListingCard
            data={handDataRecord}
            showHandPlayIcon={true}
            onItemPress={onHandItemPressed}
            onClickHandId={onClickHandId}
            isWeb={isWeb}
            onHandleHandClick={onClickHand}
            onBookmarkClick={onBookmarkClick}
            isTagBookmarked={isTagBookmarked}
            isSelected={isSelected}
            customSelectedCardArrow={{ right: -2 }}
            customSelectedCardArrowInner={{ right: 1, transform: [{ scale: '1.47' }] }}
            screenName={screenName}
          />
        </View>
      )
    },
    [handData, isTagBookmarked, isWeb, onHandItemPressed]
  )

  const ListHeader = ({ count }): ReactElement => (
    <View style={styles.WebHeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Hands ${count ? `(${count})` : ''}`}</Text>
      <CustomTouchableOpacity onPress={openModal}>
        <View style={styles.FilterButton}>
          <Text style={styles.FilterTitle}>{FILTER_MODAL_OPTIONS.find((el) => el.value === selectedValue)?.label}</Text>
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
      return <ListShimmerCardLoader />
    }
    if ((!isHandsListLoading && hasNextPage) || (!isTournamentHandsListLoading && hasTournamentNextPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, isHandsListLoading, hasTournamentNextPage, isTournamentHandsListLoading])

  const onClickExpanded = (value) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      sessionId: sessionData?.session_id,
      tournamentId: sessionData?.tournament_id,
      isHands: true,
      startDate: start_date,
      endDate: end_date,
      isTournament,
      handsCount: totalHandsCount || 0,
      setIsExpanded,
      shouldShowHandsLabel: true
    })
    setIsExpanded(value)
  }

  const renderListHeaderComponents = () => (
    <>
      {!!sessionData && <SessionHeader data={sessionData} isTournament={isTournament} />}
      <ProfitLossChart
        sessionId={sessionData?.session_id}
        tournamentId={sessionData?.tournament_id}
        isTournament={isTournament}
        handsCount={totalHandsCount || 0}
        isHands={true}
        shouldShowHandsLabel={true}
        startDate={start_date}
        endDate={end_date}
        isExpanded={false}
        onHandleExpand={onClickExpanded}
        screenName={isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS}
      />
      <ListHeader count={totalHandsCount} />
    </>
  )

  const HandsListingContainer = (
    <>
      <View>{renderListHeaderComponents()}</View>
      <View style={styles.ItemContainer}>
        <CustomFlashList
          estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
          data={handsListData}
          renderItem={renderHandItem}
          onEndReached={onEndReachedHandListing}
          onEndReachedThreshold={0.5}
          keyExtractor={(item, index): string => `${item?._index}_${index}`}
          contentContainerStyle={styles.FlatListContainer}
          nestedScrollEnabled={true}
          ListEmptyComponent={renderEmptyComponent}
          ListFooterComponent={renderFooterComponent}
          containerStyle={styles.HandItemContainer}
          key={`hand-list-${handData?.hand_id}`}
          extraData={[handData?.hand_id, isTagBookmarked]}
        />
        {handData && Object.keys(handData).length !== 0 && (
          <View style={styles.HandItemContainer}>
            <HandInfo info={{ handData: handData }} screenName={screenName} />
          </View>
        )}
      </View>
    </>
  )

  return (
    <>
      <ScrollView style={styles.mainContainer}>
        <WebHeader title={'Sessions Details'} />
        {HandsListingContainer}
        {ModalComponent}
      </ScrollView>
      <WebModal title="Edit/Reorder Tags" isOpen={isModalOpen} headerStyles={styles.ExtendedHeader} onClose={closeModal}>
        <ReorderModal data={tagsData} closeModal={closeModal} isFetching={isFetching} />
      </WebModal>
      <WebModal isOpen={editingTag} onClose={onUpdateIsEditingTag} headerStyles={styles.ExtendedHeader} shouldShowDeleteIcon={false}>
        <HandTaggingModal
          editingTag={editingTag}
          onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
          handId={handId}
          onSaveBookmark={handleSaveBookmark}
          onUpdateIsEditingTag={onUpdateIsEditingTag}
        />
      </WebModal>
      <WebModal isOpen={isTagCreationErrorModalVisible} onClose={onCloseIsTagCreationErrorModalVisible} shouldShowDeleteIcon={false}>
        <TagCreationErrorModal
          onCloseIsTagCreationErrorModalVisible={onCloseIsTagCreationErrorModalVisible}
          onOpenReorderModal={onOpenReorderModal}
        />
      </WebModal>
    </>
  )
}
