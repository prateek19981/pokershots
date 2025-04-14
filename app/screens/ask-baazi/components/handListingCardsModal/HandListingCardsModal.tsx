import React, { useRef, useEffect, forwardRef, useMemo, useCallback } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { ScrollView, Text, View } from 'react-native'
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
  // const handListingModalTitle = handHistoryData?.title
  // console.log('handHistoryData', handHistoryData)
  // console.log('selectedTag', selectedTag)

  const currentSelectedTag = handHistoryData?.find((item) => item?.tag === selectedTag)

  // const handListingModalData = handHistoryData?.records || []

  const fetchHandsList = async ({ pageParam }): Promise<any> => {
    // const sortingParams = getSortingParams(selectedValue)
    const result = await Api.getBottomSheetAnalyzedHandsList({
      user_id: AppConfig.userId,
      hand_type: 'cash',
      filter: currentSelectedTag?.tag_id,
      from: pageParam,
      size: HANDS_PAGE_SIZE
    })
    return result?.msg
  }

  const {
    data: handsListPages,
    isLoading: isHandsListLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery({
    queryKey: [`cashgame-hand-list-${selectedTag}`],
    queryFn: ({ pageParam = 0 }) => fetchHandsList({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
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

  // 3. Make sure the component is properly reset when closed
  const handleSheetChanges = (index: number) => {
    if (index === -1) {
      setShowChatbotHandHistoryModal(false)
    }
  }

  const renderFooterComponent = useCallback(() => {
    if (isHandsListLoading) {
      return <ListShimmerCardLoader />
    }
    if (!isHandsListLoading && hasNextPage) {
      return <ListShimmerCardLoader />
    }
  }, [hasNextPage, isHandsListLoading])

  return (
    <BottomSheet
      index={index}
      ref={bottomSheetRef}
      snapPoints={['80%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onChange={handleSheetChanges}
    >
      <ScrollView>
        <BottomSheetView>
          <BottomSheetFlatList
            data={handsListData}
            renderItem={({ item, index }): React.ReactElement => {
              const isLastItem = index === handsListData.length - 1

              if (!item) return <></>
              const handData = transformHandData(item)
              return (
                <View style={isLastItem ? styles.LastItemContainer : {}}>
                  <HandCard data={handData} onChatItemClick={onChatItemClick} isInBottomSheet={true} />
                </View>
              )
            }}
            onEndReached={onEndReachedHandListing}
            onEndReachedThreshold={0.5}
            keyExtractor={(item, index): string => `${item?.hand_id}_${index}`}
            contentContainerStyle={styles.Container}
            nestedScrollEnabled
            ListHeaderComponent={
              <View style={styles.HeaderContainer}>
                <Text style={styles.HeaderText}>Select Hand</Text>
              </View>
            }
            ListFooterComponent={renderFooterComponent}
          />
        </BottomSheetView>
      </ScrollView>
    </BottomSheet>
  )
}
