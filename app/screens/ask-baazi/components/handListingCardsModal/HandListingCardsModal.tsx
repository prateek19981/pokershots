import React, { useRef, useEffect, useMemo, useCallback, useState } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { Text, View } from 'react-native'
import { styles } from './handListingCards.styles'
import { HandCard } from '../hand-card'
import { getIsWeb, getToken, transformCardMapping } from '@poker-shots/utils'
import { useChatbotHandHistoryModalStore } from '../../../../store/chatbot-store'
import { useInfiniteQuery } from '@tanstack/react-query'
import { AppConfig } from '@poker-shots/services'
import { ListShimmerCardLoader, SortingModalButton } from '@poker-shots/components'
import axios from 'axios'
import { coreEnv } from '../../../../config/env.prod'
import { SORT_CATEGORIES } from '../../../analyse-tagged-hands/analyse-tagged-hands.props'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../../../utils/ga-events'
import { SortingModal } from '../../../../components/sorting-modal-button/components'
import { SortingFilterModal } from '../../../../components/sorting-filter-modal/sorting-filter-modal'
import { useFilterSortingStore } from '../../../../store/filter-sorting-store'

const HANDS_PAGE_SIZE = 5

export interface HandListingCardsModalProps {
  onChatItemClick: (item: any) => void
}

const transformHandData = (item: any) => ({
  handId: item?.hand_id || '',
  sessionId: item?.session_id || '',
  startDateTime: item?.hand_start_time || '',
  playerCards: transformCardMapping(item?.player_cards) || [],
  tableCards: transformCardMapping(item?.community_cards) || [],
  tableRitCards: transformCardMapping(item?.community_cards_rit) || [],
  tableRit2Cards: transformCardMapping(item?.community_cards_rit2) || [],
  doubleBoardCards: transformCardMapping(item?.community_cards_doubleboard) || [],
  winLoss: item?.profit_loss || 0,
  bigBlind: item?.big_blind || 0,
  smallBlind: item?.small_blind || 0,
  splashAmount: item?.splash_drop_amount || 0,
  megaSplashDropped: item?.is_mega_splash || false,
  bombAnte: item?.ante || 0,
  isBombPot: item?.is_bompot || false,
  isHandTagged: item?.is_hand_tagged || false,
  profit_loss_bb: item?.profit_loss_bb || 0,
  onSelectionProps: item?.onSelectionProps
})

const sortCategoriesList = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]

const getSortingParams = (selectedValue) => {
  switch (selectedValue) {
    case 'Time: Latest to oldest':
      return {
        sort_by: 'hand_start_time',
        order: 'desc'
      }
    case 'Latest to oldest':
      return {
        sort_by: 'hand_start_time',
        order: 'desc'
      }
    case 'Time: Oldest to latest':
      return {
        sort_by: 'hand_start_time',
        order: 'asc'
      }
    case 'Oldest to latest':
      return {
        sort_by: 'hand_start_time',
        order: 'asc'
      }
    case 'Winnings: Min to Max':
      return {
        sort_by: 'profit_loss',
        order: 'asc'
      }
    case 'Winnings: Max to Min':
      return {
        sort_by: 'profit_loss',
        order: 'desc'
      }
    default:
      return {
        sort_by: 'hand_start_time',
        order: 'desc'
      }
  }
}

export const HandListingCardsModal: React.FC<HandListingCardsModalProps> = ({ onChatItemClick }) => {
  const bottomSheetRef = useRef<any>(null)
  const sortingModalRef = useRef(null)
  const filterSortingDetails = useFilterSortingStore()
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const isFilterChanged = JSON.stringify(selectedSortCategory) !== JSON.stringify('Latest to oldest')
  const { handHistoryData, selectedTag, showChatbotHandHistoryModal, setShowChatbotHandHistoryModal } = useChatbotHandHistoryModalStore()

  const currentSelectedTag = handHistoryData?.find((item) => item?.tag === selectedTag)

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
    createGAEvent(GA_EVENT_NAMES.SORT_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }).current

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
  }).current

  const fetchHandsList = async ({ pageParam }): Promise<any> => {
    const sortingParams = getIsWeb() ? getSortingParams(filterSortingDetails.sortBy) : getSortingParams(selectedSortCategory)
    const { data: apiResponse } = await axios.get(`${coreEnv.API_BASE_URL}/v2/sensei/analyze-tag-hands`, {
      headers: {
        Authorization:
          'Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjJiN2JhZmIyZjEwY2FlMmIxZjA3ZjM4MTZjNTQyMmJlY2NhNWMyMjMiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzU0OTQ4OTk4LCJleHAiOjE3NTQ5NTI1OTgsImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.BInluGj6sGvR20DkvYDTGIseJ7DrMLiL-ExzlMQXsEgUgDwvCh9UgT-jFcYn9w6WRaJXicim89zoIF2NV3BUg_HdYMDFHY26q4Z3i903WWbD4GYNrvvfhmJ0ZYRR3pO4VKh-XIOWnOs_3ko_gs1QXctns705Hil9OAbfP_DSCu2OgHFv6I5CCrHr7Gk7sXqXyFaeyBiyzldlnJFtSjYdGcPlaHZNGcSO0i3u5xmaRTBiSYokJ1E8mvUzhBe1vzbGsRWe6Ka6RNxXTRJ-rN83W9XdQCOahu45oz9cHXJ8WL5tz6ULE9jdelRKLQDc9ArF-uqBB143XLilLIRbg8isAQ'
      },
      params: {
        user_id: AppConfig.userId,
        hand_type: 'cash',
        filter: currentSelectedTag?.tag_id,
        offset: pageParam,
        size: HANDS_PAGE_SIZE,
        ...sortingParams
      }
    })
    return apiResponse.response
  }

  const {
    data: handsListPages,
    isLoading: isHandsListLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery({
    queryKey: [`cashgame-hand-list-${selectedTag}-${selectedSortCategory}-${filterSortingDetails.sortBy}`],
    queryFn: ({ pageParam = 0 }) => fetchHandsList({ pageParam }),
    getNextPageParam: (lastPage) => {
      const nextOffset = lastPage?.data?.nextOffset
      return nextOffset > 0 ? nextOffset : undefined
    },
    initialPageParam: 0
  })

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isHandsListLoading) {
      fetchNextPage()
    }
  }

  const handsListData = useMemo(() => handsListPages?.pages.flatMap((page) => page?.data?.records) || [], [handsListPages])

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} enableTouchThrough={false} />
  )

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (bottomSheetRef.current && showChatbotHandHistoryModal) {
        bottomSheetRef.current.snapToIndex(0)
      }
    }, 100)
    return () => clearTimeout(timeout)
  }, [bottomSheetRef.current, showChatbotHandHistoryModal])

  const index = showChatbotHandHistoryModal ? 0 : -1

  const handleSheetChanges = (index: number) => {
    if (index === -1) {
      setShowChatbotHandHistoryModal(false)
    }
  }

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading || hasNextPage) {
      return <ListShimmerCardLoader />
    }
    return null
  }, [hasNextPage, isHandsListLoading])

  return (
    <>
      <BottomSheet
        index={index}
        ref={bottomSheetRef}
        snapPoints={['80%']}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        onChange={handleSheetChanges}
      >
        <BottomSheetFlatList
          data={handsListData}
          renderItem={({ item, index }) => {
            if (!item) return null
            const handData = transformHandData(item)
            const isLastItem = index === handsListData.length - 1
            return (
              <View style={isLastItem ? styles.LastItemContainer : {}}>
                <HandCard data={handData} onChatItemClick={onChatItemClick} isInBottomSheet={true} />
              </View>
            )
          }}
          onEndReached={onEndReachedHandListing}
          onEndReachedThreshold={0.4}
          keyExtractor={(item, index) => `${item?.hand_id}_${index}`}
          style={{ flex: 1 }} // ✅ Required for Android to work properly
          contentContainerStyle={{
            ...styles.Container,
            paddingBottom: 60 // ✅ Gives space at bottom, improves scroll behavior
          }}
          ListHeaderComponent={
            <View style={styles.HeaderContainer}>
              <Text style={styles.HeaderText}>Select Hand</Text>
              {getIsWeb() ? (
                <SortingFilterModal filterDetails={filterSortingDetails} />
              ) : (
                <SortingModalButton
                  selectedSortCategory={selectedSortCategory}
                  onSortingModalShow={onSortingModalShow}
                  isFilterChanged={isFilterChanged}
                />
              )}
            </View>
          }
          stickyHeaderIndices={[0]}
          ListFooterComponent={renderFooterComponent}
        />
      </BottomSheet>
      <SortingModal
        ref={sortingModalRef}
        sortCategoriesList={sortCategoriesList}
        selectedSortCategory={selectedSortCategory}
        updateSelectedSortCategory={updateSelectedSortCategory}
      />
    </>
  )
}
