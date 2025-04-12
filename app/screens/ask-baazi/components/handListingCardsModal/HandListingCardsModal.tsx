import React, { useRef, useEffect, forwardRef } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { ScrollView, Text, View } from 'react-native'
import { styles } from './handListingCards.styles'
import { HandCard } from '../hand-card'
import { transformCardMapping } from '@poker-shots/utils'
import { useChatbotHandHistoryModalStore } from '../../../../store/chatbot-store'

export interface HandListingCardsModalProps {
  onChatItemClick: (item: any) => void
}

export const HandListingCardsModal: React.FC<HandListingCardsModalProps> = ({ onChatItemClick }) => {
  const bottomSheetRef = useRef<any>(null)
  const { handHistoryData, showChatbotHandHistoryModal, setShowChatbotHandHistoryModal } = useChatbotHandHistoryModalStore()
  // const handListingModalTitle = handHistoryData?.title

  const handListingModalData = handHistoryData?.records || []

  const filteredRecords =
    handListingModalData?.map((item) => ({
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
    })) || []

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

  return (
    <BottomSheet
      index={index}
      ref={bottomSheetRef}
      snapPoints={['80%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onChange={handleSheetChanges}
    >
      <BottomSheetView>
        <BottomSheetFlatList
          data={filteredRecords}
          renderItem={({ item, index }) => {
            const isLastItem = index === filteredRecords.length - 1
            return (
              <View style={isLastItem ? styles.LastItemContainer : {}}>
                <HandCard data={item} onChatItemClick={onChatItemClick} isInBottomSheet={true} />
              </View>
            )
          }}
          keyExtractor={(item, index) => `${item?.handId}-${index}`}
          contentContainerStyle={styles.Container}
          nestedScrollEnabled
          ListHeaderComponent={
            <View style={styles.HeaderContainer}>
              <Text style={styles.HeaderText}>Select Hand</Text>
            </View>
          }
        />
      </BottomSheetView>
    </BottomSheet>
  )
}
