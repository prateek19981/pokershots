import React, { ReactElement, useRef, useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text, FlatList, Animated } from 'react-native'
import { styles } from './session-details.style'
import { HandListingCard } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { HandDetailsResponse, HandRecord } from './session-details.prop'
import { useRoute } from '@react-navigation/native'
import { useNavigation } from '@react-navigation/native'
import { getIsWeb, transformCardMapping } from '@poker-shots/utils'
import { useSelectionModal } from './selection-modal'
import { ScreensMap, RootStackParamList } from '@poker-shots/constants'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ListShimmerCardLoader, SortingModalButton } from '@poker-shots/components'
import { ProfitLossChart } from '../game-sessions/profit-loss-charts'
import WebHeader from '../../components/web-header'
import { HandInfo } from '../hand-info'
import { SessionHeader } from '../../components/session-header'
import { AnalyzedTaggedHandsFilterResponse, GAME_TYPES } from '../analyse-tagged-hands/analyse-tagged-hands.props'
import WebModal from '../../components/web-modal'
import ReorderModal from '../analyse-tagged-hands/components/reorder-modal'
import { HandTaggingModal } from '../../components/hand-listing-card/hand-tagging-modal/hand-listing-modal.web'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal.web'
import { ScrollView } from 'react-native-gesture-handler'
import { SortingModal } from '../../components/sorting-modal-button/components/sorting-modal/sorting-modal.web'
import { SORT_CATEGORIES, SORT_CATEGORY_LIST } from './session-details.prop'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { SenseiLauncher } from '../hand-info/components/sensei-launcher/sensei-launcher.web'
import { useCollapsibleHeader } from '../analyse-tagged-hands/hooks/useCollapsibleHeader'
import { EmptyState } from '../../components/empty-state'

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
    case 'Latest to oldest':
      return {
        sortKey: 'hand_start_time',
        order: 'desc'
      }
    case 'Oldest to latest':
      return {
        sortKey: 'hand_start_time',
        order: 'asc'
      }
    case 'Winnings: Min to Max':
      return {
        sortKey: 'profit_loss',
        order: 'asc'
      }
    case 'Winnings: Max to Min':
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
  const {
    isTournament,
    sessionData: stringifiedSessionData = '',
    start_date,
    end_date,
    sessionEndTime,
    tounamentSessionId,
    tounamentSessionData,
    screenNameRef
  } = route.params || {}

  const [isExpanded, setIsExpanded] = useState(false)
  const [bookMarkedHandId, setBookMarkedHandId] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState('')
  const [editingTag, setEditingTag] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const [isSortModalOpen, setIsSortModalOpen] = useState(false)
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const [handData, setHandData] = useState({})
  const [handId, setHandId] = useState<string>('')
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const isWeb = getIsWeb()
  type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>
  const navigation = useNavigation<NavigationType>()
  const [isFirstSelected, setIsFirstSelected] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const { animatedHeaderStyle, onScroll } = useCollapsibleHeader(isTournament ? 0 : 440)

  const sessionData = stringifiedSessionData === '' ? '' : JSON.parse(stringifiedSessionData) || {}
  const updatedSessionData = sessionData || tounamentSessionData

  const sortButtonRef = useRef(null)

  const screenName = isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS

  const toggleSortModal = () => {
    setIsSortModalOpen(!isSortModalOpen)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }
  const onOpenReorderModal = () => {
    setIsModalOpen(true)
    createGAEvent(GA_EVENT_NAMES.EDIT_REORDER_BUTTON_CLICKED, { screenName })
  }

  const onBookmarkClick = (hand_id: string) => {
    setHandId(hand_id)
    setEditingTag(true)
    if (getIsWeb()) {
      window?.updateIsInSidebarBackdrop?.(true)
    }
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, { screenName })
  }

  const onUpdateIsEditingTag = () => {
    setEditingTag(false)
    if (getIsWeb()) {
      window?.updateIsInSidebarBackdrop?.(false)
    }
  }

  const onOpenSortModal = () => {
    setIsSortModalOpen(true)
  }

  const onCloseSortModal = () => {
    setIsSortModalOpen(false)
  }

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
    onCloseSortModal()
  }).current

  const onCloseIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(false)
  }

  const onUpdateIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(true)
  }

  const handleSaveBookmark = (handId, isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
    setBookMarkedHandId(handId)
  }

  const onClickHandId = (handId) => {
    setHandId(handId)
  }

  useEffect(() => {
    setIsFirstSelected(true)
  }, [selectedSortCategory])

  // Hand List API call
  const fetchHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedSortCategory)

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
    queryKey: [`cashgame-hand-list-${updatedSessionData?.session_id}-${selectedSortCategory}`],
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
      user_id: AppConfig.userId,
      hand_type: isTournament ? 'tour' : 'cash',
      is_rival_hand: false
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const { data: tagsData, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: ['analyzed-tagged-hands-filters'],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const onClickHand = (data) => {
    setHandData({ ...data })
    setIsFirstSelected(false)
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
  }

  const fetchTournamentHandsList = async ({ pageParam }): Promise<HandDetailsResponse> => {
    const sortingParams = getSortingParams(selectedSortCategory)
    const result = await Api.getTournamentHandDetails({
      user_id: AppConfig.userId,
      tournament_id: updatedSessionData?.tournament_id || tounamentSessionId,
      from: pageParam,
      size: HANDS_PAGE_SIZE,
      ...sortingParams
    })
    return result?.msg?.[0] || []
  }

  const tournamentSessionId = updatedSessionData?.tournament_id || tounamentSessionId

  const {
    data: tournamentHandsListPages,
    isLoading: isTournamentHandsListLoading,
    fetchNextPage: fetchTournamentNextPage,
    hasNextPage: hasTournamentNextPage
  } = useInfiniteQuery({
    queryKey: [`tournament-hand-list-${tournamentSessionId}-${selectedSortCategory}`],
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
        setHandData(() => {
          if (tournamentData?.[0]?._source) {
            return { ...tournamentData?.[0]?._source }
          }
          return undefined
        })
      }
      return tournamentData
    }
    const handsData = handsListPages?.pages.flatMap((page) => page?.record) || []
    if ((handData && Object.keys(handData).length === 0) || !handData || handsData.length === 0) {
      setHandData(() => {
        if (handsData?.[0]?._source) {
          return { ...handsData?.[0]?._source }
        }
        return undefined
      })
    }
    return handsData
  }, [isTournament, tournamentHandsListPages, handsListPages, handData])

  useEffect(() => {
    if (handsListData.length > 0 && Object.keys(handData || {}).length === 0) {
      setHandData(() => {
        if (handsListData?.[0]?._source) {
          return { ...handsListData?.[0]?._source }
        }
        return undefined
      })
    }
  }, [handsListData, handData])

  useEffect(() => {
    if (handsListData.length > 0 && Object.keys(handData || {}).length === 0) {
      setHandData(handsListData?.[0]?._source)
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

  const selectedGameType = isTournament ? GAME_TYPES.TOURNAMENT : GAME_TYPES.CASH_GAME

  const renderHandItem = useCallback(
    ({ item, index }: { item: HandRecord }): React.ReactElement => {
      if (!item) return <></>
      const handDataRecord = transformHandData(item)
      const isSelected = isFirstSelected && index == 0 ? true : handData?.handId == item?._source?.hand_id
      return (
        <View style={styles.HandListItem}>
          <HandListingCard
            data={handDataRecord}
            onItemPress={onHandItemPressed}
            onClickHandId={onClickHandId}
            isWeb={isWeb}
            onHandleHandClick={onClickHand}
            onBookmarkClick={onBookmarkClick}
            isSelected={isSelected}
            customSelectedCardArrow={{ right: 3, zIndex: 4 }}
            customSelectedCardArrowInner={{ right: 7, transform: [{ scale: '1.55' }], zIndex: 5 }}
            selectedGameType={selectedGameType}
            screenName={screenName}
          />
        </View>
      )
    },
    [handData, isTagBookmarked, isWeb, onHandItemPressed, isFirstSelected]
  )

  const ListHeader = ({ count }): ReactElement => (
    <View style={styles.WebHeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Hands ${count ? `(${count})` : ''}`}</Text>
      <SortingModalButton
        selectedSortCategory={selectedSortCategory}
        onSortingModalShow={toggleSortModal}
        isSortModalOpen={isSortModalOpen}
      />

      <SortingModal
        sortCategoriesList={SORT_CATEGORY_LIST}
        onOpenSortingModal={onOpenSortModal}
        onCloseSortingModal={onCloseSortModal}
        updateSelectedSortCategory={updateSelectedSortCategory}
        selectedSortCategory={selectedSortCategory}
        buttonRef={sortButtonRef}
        isOpen={isSortModalOpen}
        onClose={onCloseSortModal}
      />
    </View>
  )

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isHandsListLoading) {
      fetchNextPage()
    } else if (hasTournamentNextPage && !isTournamentHandsListLoading) {
      fetchTournamentNextPage()
    }
  }

  const renderEmptyComponent = useCallback(
    () =>
      isHandsListLoading || isTournamentHandsListLoading ? (
        <ListShimmerCardLoader />
      ) : (
        <View>
          <EmptyState
            message="No Hands data are available"
            subMessage="Try adjusting the date range to explore your stats"
            emptyStateIcon="session_and_hands_empty"
          />
        </View>
      ),
    [isTournamentHandsListLoading, isHandsListLoading]
  )

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading || isTournamentHandsListLoading) {
      return <ListShimmerCardLoader />
    }
    if ((!isHandsListLoading && hasNextPage) || (!isTournamentHandsListLoading && hasTournamentNextPage)) return <ListShimmerCardLoader />
  }, [hasNextPage, isHandsListLoading, hasTournamentNextPage, isTournamentHandsListLoading])

  const onClickExpanded = (value) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      sessionId: updatedSessionData?.session_id,
      tournamentId: updatedSessionData?.tournament_id,
      isHands: true,
      startDate: start_date,
      endDate: end_date,
      isTournament,
      handsCount: totalHandsCount || 0,
      setIsExpanded,
      shouldShowHandsLabel: true,
      sessionEndTime,
      graphType: 'hands',
      tooltipLabelKey: 'session_detail'
    })
    setIsExpanded(value)
  }

  const extraProps = useMemo(() => [handData?.hand_id, isTagBookmarked], [handData?.hand_id, isTagBookmarked])

  const renderSessionInfoComponent = () => (
    <>
      <Animated.View style={animatedHeaderStyle}>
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
            sessionEndTime={sessionEndTime}
            graphType="hands"
            screenName={isTournament ? GA_SCREEN_NAMES.TOURNAMENTS_SESSION_DETAILS : GA_SCREEN_NAMES.CASH_GAME_SESSION_DETAILS}
            isSessionDetails={true}
            tooltipLabelKey="session_detail"
            toolTipContainerStyle={{ width: 220, maxHeight: 147, left: 392 }}
          />
        )}
        <View style={styles.BorderStyle} />
      </Animated.View>
    </>
  )

  const renderHeaderComponent = () => (
    <View style={styles.HandsCountContainer}>
      <ListHeader count={totalHandsCount} />
    </View>
  )

  const HandsListingContainer = (
    <>
      {renderSessionInfoComponent()}
      <View style={styles.ItemContainer}>
        <FlatList
          estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
          data={handsListData}
          renderItem={renderHandItem}
          onEndReached={onEndReachedHandListing}
          onEndReachedThreshold={0.5}
          keyExtractor={(item, index): string => `${item?._index}_${index}`}
          nestedScrollEnabled={true}
          ListHeaderComponent={renderHeaderComponent}
          ListEmptyComponent={renderEmptyComponent}
          ListFooterComponent={renderFooterComponent}
          containerStyle={styles.HandItemContainer}
          stickyHeaderIndices={[0]}
          key={`hand-list-${handData?.hand_id}`}
          extraData={extraProps}
          onScroll={onScroll}
        />
        {handData && Object.keys(handData).length !== 0 && (
          <View style={styles.HandItemContainer}>
            <HandInfo
              info={{ handData: { ...handData }, selectedGameType }}
              selectedSortCategory={selectedSortCategory}
              screenName={screenName}
              senseiHidden={true}
              customContainerStyle={styles.CustomHandInfoStyle}
            />
          </View>
        )}
      </View>
    </>
  )

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y
    setIsScrolled(scrollY > 0)
  }

  useEffect(() => {
    screenNameRef.current = isTournament ? 'Tournament Details' : 'Sessions Details'
  }, [])

  return (
    <>
      {/* CAUTION: maxHeight 60 below is also used to position sensei launcher in sensei-launcher.web.tsx */}

      <View style={styles.stickyHeader}>
        <WebHeader title={isTournament ? 'Tournament Details' : 'Sessions Details'} shouldSHowBackButton={true} />
        {!!updatedSessionData && <SessionHeader data={updatedSessionData} isTournament={isTournament} />}
      </View>
      <ScrollView onScroll={handleScroll} scrollEventThrottle={25} style={styles.mainContainer}>
        {HandsListingContainer}
      </ScrollView>
      <SenseiLauncher
        info={{ handData: { ...handData }, selectedGameType }}
        selectedSortCategory={selectedSortCategory}
        screenName={screenName}
        screenNameRef={screenNameRef}
      />
      <WebModal title="Edit/Reorder Tags" isOpen={isModalOpen} headerStyles={styles.ExtendedHeader} onClose={closeModal}>
        <ReorderModal data={tagsData} closeModal={closeModal} isFetching={isFetching} selectedGameType={selectedGameType} />
      </WebModal>
      <WebModal isOpen={editingTag} onClose={onUpdateIsEditingTag} headerStyles={styles.ExtendedHeader} shouldShowDeleteIcon={false}>
        <HandTaggingModal
          editingTag={editingTag}
          onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
          handId={handId}
          isTournament={isTournament}
          onSaveBookmark={handleSaveBookmark}
          onUpdateIsEditingTag={onUpdateIsEditingTag}
          setErrorMessage={setErrorMessage}
        />
      </WebModal>
      <WebModal isOpen={isTagCreationErrorModalVisible} onClose={onCloseIsTagCreationErrorModalVisible} shouldShowDeleteIcon={false}>
        <TagCreationErrorModal
          onCloseIsTagCreationErrorModalVisible={onCloseIsTagCreationErrorModalVisible}
          onOpenReorderModal={onOpenReorderModal}
          selectedGameType={selectedGameType}
          errorMessage={errorMessage}
        />
      </WebModal>
    </>
  )
}
