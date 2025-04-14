import React, { useRef, useEffect, useCallback, useMemo } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { Text, View } from 'react-native'
import { styles } from './handListingCards.styles'
import { HandCard } from '../hand-card'
import { transformCardMapping } from '@poker-shots/utils'
import { useChatbotHandHistoryModalStore } from '../../../../store/chatbot-store'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { ListShimmerCardLoader } from '@poker-shots/components'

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

export const HandListingCardsModal: React.FC<HandListingCardsModalProps> = ({ onChatItemClick }) => {
  const bottomSheetRef = useRef<any>(null)
  const { handHistoryData, selectedTag, showChatbotHandHistoryModal, setShowChatbotHandHistoryModal } = useChatbotHandHistoryModalStore()

  const currentSelectedTag = handHistoryData?.find((item) => item?.tag === selectedTag)

  const fetchHandsList = async ({ pageParam }): Promise<any> => {
    console.log(`Fetching hands with pageParam: ${pageParam}`)
    try {
      const result = await Api.getBottomSheetAnalyzedHandsList({
        user_id: AppConfig.userId,
        hand_type: 'cash',
        filter: currentSelectedTag?.tag_id,
        offset: pageParam,
        size: HANDS_PAGE_SIZE
      })
      console.log(`Fetch success, records count: ${result?.msg?.data?.records?.length}`)
      console.log(`Next offset: ${result?.msg?.data?.nextOffset}`)
      return result?.msg
    } catch (error) {
      console.error('Error fetching hands:', error)
      throw error
    }
  }

  const {
    data: handsListPages,
    isLoading: isHandsListLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    queryKey: [`cashgame-hand-list-${selectedTag}`],
    queryFn: ({ pageParam = 0 }) => fetchHandsList({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const currentTotalItems = allPages.reduce((total, page) => total + (page?.data?.records?.length || 0), 0)

      console.log(`Current total items: ${currentTotalItems}`)

      const hasMoreItems = lastPage?.data?.records?.length === HANDS_PAGE_SIZE

      console.log(`Has more items: ${hasMoreItems}, Last page records: ${lastPage?.data?.records?.length}`)

      return hasMoreItems ? currentTotalItems : undefined
    },
    initialPageParam: 0,
    enabled: showChatbotHandHistoryModal && !!currentSelectedTag?.tag_id
  })

  useEffect(() => {
    if (handsListPages) {
      console.log(`Total pages: ${handsListPages.pages.length}`)
      console.log(`Has next page: ${hasNextPage}`)
    }
  }, [handsListPages, hasNextPage])

  const handsListData = useMemo(() => {
    const data = handsListPages?.pages.flatMap((page) => page?.data?.records) || []
    console.log(`Total handsList items: ${data.length}`)
    return data
  }, [handsListPages])

  const onEndReachedHandListing = useCallback(() => {
    console.log('End reached', { hasNextPage, isLoading: isHandsListLoading, isFetchingNext: isFetchingNextPage })
    if (hasNextPage && !isHandsListLoading && !isFetchingNextPage) {
      console.log('*** FETCHING NEXT PAGE ***')
      fetchNextPage()
    }
  }, [hasNextPage, isHandsListLoading, isFetchingNextPage, fetchNextPage])

  const renderBackdrop = useCallback((props) => (
    <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} enableTouchThrough={false} />
  ), [])

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (bottomSheetRef.current && showChatbotHandHistoryModal) {
        bottomSheetRef.current.snapToIndex(0)
      }
    }, 100)
    return () => clearTimeout(timeout)
  }, [showChatbotHandHistoryModal])

  const index = showChatbotHandHistoryModal ? 0 : -1

  const handleSheetChanges = useCallback((index: number) => {
    if (index === -1) {
      setShowChatbotHandHistoryModal(false)
    }
  }, [setShowChatbotHandHistoryModal])

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading || isFetchingNextPage) {
      return <ListShimmerCardLoader />
    }
    return null
  }, [isHandsListLoading, isFetchingNextPage])

  const renderItem = useCallback(({ item, index }) => {
    if (!item) return null

    const isLastItem = index === handsListData.length - 1
    const handData = transformHandData(item)

    return (
      <View style={isLastItem ? styles.LastItemContainer : {flex: 1}}>
        <HandCard
          data={handData}
          onChatItemClick={onChatItemClick}
          isInBottomSheet={true}
        />
      </View>
    )
  }, [handsListData.length, onChatItemClick])

  const keyExtractor = useCallback((item, index) =>
    `${item?.hand_id || ''}_${index}`,
  [])

  const renderHeader = useCallback(() => (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderText}>Select Hand</Text>
    </View>
  ), [])

  return (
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
        renderItem={renderItem}
        onEndReached={onEndReachedHandListing}
        onEndReachedThreshold={0.7} // Increased from 0.5 to 0.7
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.Container}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooterComponent}
        initialNumToRender={HANDS_PAGE_SIZE}
        onMomentumScrollEnd={() => {
          console.log('Momentum scroll ended')
        }}
      />
    </BottomSheet>
  )
}