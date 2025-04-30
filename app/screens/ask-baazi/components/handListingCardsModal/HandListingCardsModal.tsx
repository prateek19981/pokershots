import React, { useRef, useEffect, useMemo, useCallback } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { Text, View } from 'react-native'
import { styles } from './handListingCards.styles'
import { HandCard } from '../hand-card'
import { getIsWeb, transformCardMapping } from '@poker-shots/utils'
import { useChatbotHandHistoryModalStore } from '../../../../store/chatbot-store'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Api, ApiService, AppConfig } from '@poker-shots/services'
import { ListShimmerCardLoader } from '@poker-shots/components'
import axios from 'axios'
import { coreEnv } from '../../../../config/env.prod'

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
    const { data: apiResponse } = await axios.get(`${coreEnv.API_BASE_URL}/v2/sensei/analyze-tag-hands`, {
      headers: {
        Authorization: `Bearer ${getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split(' ')[1]}`
      },
      params: {
        user_id: AppConfig.userId,
        hand_type: 'cash',
        filter: currentSelectedTag?.tag_id,
        offset: pageParam,
        size: HANDS_PAGE_SIZE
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
    queryKey: [`cashgame-hand-list-${selectedTag}`],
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
          </View>
        }
        stickyHeaderIndices={[0]}
        ListFooterComponent={renderFooterComponent}
      />
    </BottomSheet>
  )
}
