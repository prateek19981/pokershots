import React, { useRef, useEffect, useState } from 'react'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { ScrollView, Text, View } from 'react-native'
import { styles } from './handListingCards.styles'
import { HandCard } from '../hand-card'
import { transformCardMapping } from '@poker-shots/utils'

export interface SwipeModalRef {
  show: () => void
  hide: () => void
  setAnimationDuration: (duration: number) => void
}

export interface HandListingCardsModalProps {
  isVisible: boolean
  onClose: () => void
  data?: any
  onChatItemClick: (any) => void
}

let bottomSheetIndex = -1

export const HandListingCardsModal: React.FC<HandListingCardsModalProps> = ({
  isVisible,
  onClose,
  data = null,
  onChatItemClick
}) => {
  const bottomSheetRef = useRef<any>()

  const handListingModalTitle = data?.title
  const handListingModalData = data?.records || []

  const hide = () => {
    bottomSheetRef.current?.snapToIndex(-1)
    onClose?.()
  }

  const show = () => {
    bottomSheetRef.current?.snapToIndex(0)
  }

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      opacity={0.5} // Customize the backdrop opacity (adjust as needed)
      enableTouchThrough={false}
    />
  )

  useEffect(() => {
    if (isVisible) {
      show()
      bottomSheetIndex = 0
    }
    else {
      hide()
      bottomSheetIndex = -1
    }
  }, [isVisible])

  const filteredRecords = handListingModalData?.map((item) => ({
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

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={['80%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onClose={onClose}
      index={bottomSheetIndex}
    >
      <ScrollView>
        <BottomSheetView>
          <BottomSheetFlatList
            data={filteredRecords}
            renderItem={({ item, index}) => {
              const isLastItem = index === filteredRecords?.length - 1
              return (
                <View style={isLastItem ? styles.LastItemContainer : {}}>
                  <HandCard  data={item} onChatItemClick={onChatItemClick} isInBottomSheet={true}/>
                </View>
              )
            }}
            keyExtractor={(item, index) => `${item?.handId}-${index}`}
            contentContainerStyle={styles.Container}
            nestedScrollEnabled={true}
            ListHeaderComponent={ <View style={styles.HeaderContainer}>
              <Text style={styles.HeaderText}>{handListingModalTitle}</Text>
            </View>}
          />
        </BottomSheetView>
      </ScrollView>
    </BottomSheet>
  )
}