import React from 'react'
import { makeStyles } from '../../rival-hand-listing-card-styles'
import { Text, View } from 'react-native'
import { transformCardMapping } from '@poker-shots/utils'
import { OverlapCardHolder } from '../../../overlap-card-holder'
import { CustomFlashList } from '../../../custom-flash-list'
import { ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'

const CARD_DIMENSIONS = {
  cardHeight: 52,
  cardWidth: 36
}

interface Winner {
  player_username: string
  player_won_amount: number | string
  player_cards: string[]
}

interface WinnersBottomSheetProps {
  isVisible?: boolean
  onClose?: () => void
  winnerArray?: Winner[]
}

export const WinnersBottomSheet: React.FC<WinnersBottomSheetProps> = ({ isVisible, onClose, winnerArray }) => {
  const formatAmount = (amount) => {
    if (!amount) return '0'
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount
    if (numAmount < 100000) {
      return numAmount.toLocaleString('en-IN')
    }
    const formatter = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    })
    return formatter.format(numAmount)
  }

  const winnerArrayLength = winnerArray?.length || 0

  let dynamicHeight = 0

  switch (winnerArrayLength) {
    case 1:
    case 2:
      dynamicHeight = 0.3
      break
    case 3:
      dynamicHeight = 0.4
      break
    case 4:
      dynamicHeight = 0.5
      break
    default:
      dynamicHeight = 0.6
  }

  const styles = makeStyles(false, dynamicHeight)
  if (!winnerArray || winnerArray.length === 0) return null

  const renderItem = ({ item, index }) => {
    const transformedCards = transformCardMapping(item.player_cards)
    const isLastItem = index === winnerArray.length - 1
    const isFirstItem = index === 0

    return (
      <View key={index} style={[styles.winnerItem, !isLastItem && styles.winnerItemBorder, isFirstItem && styles.winnerItemBorderTop]}>
        <View style={styles.winnerInfoContainer}>
          <View>
            <Text style={styles.winnerName}>{item.player_username}</Text>
            <View style={styles.winnerAmountContainer}>
              <Text style={styles.winnerAmountTitle}>Won:</Text>
              <Text style={styles.winnerAmount}>₹{formatAmount(item.player_won_amount)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.winnerCards}>
          {item.player_cards && item.player_cards.length > 0 && (
            <OverlapCardHolder
              cards={[transformedCards]}
              cardHeight={CARD_DIMENSIONS.cardHeight}
              cardWidth={CARD_DIMENSIONS.cardWidth}
              cardOverlapLeftMargin={item.player_cards.length <= 2 ? 40 : 19}
              frontCardType="classic"
              backCardType="classic"
            />
          )}
        </View>
      </View>
    )
  }

  return (
    <SwipeModal
      tag={'winnerBottomSheet'}
      isVisible={isVisible}
      onBackdropPress={onClose}
      slideDirection={'bottom'}
      onModalHide={onClose}
      animationOffset={-500}
      showHeader={false}
      avoidKeyboard={true}
      containerStyle={styles.ModalContainer}
      modalType={ModalType.ANIMATED}
    >
      <View style={styles.Container}>
        <View style={styles.ModalHeader}>
          <Text style={styles.ModalTitle}>Winners</Text>
        </View>
        <View style={styles.ShadowLineBreak} />
        <View style={styles.listContainer}>
          <CustomFlashList
            data={winnerArray}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.flashListContent}
            estimatedItemSize={100}
          />
        </View>
      </View>
    </SwipeModal>
  )
}
