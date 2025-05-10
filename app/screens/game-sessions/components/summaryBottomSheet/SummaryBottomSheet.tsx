import React from 'react'
import { Text, View } from 'react-native'
import { ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomFlashList } from '@poker-shots/components'
import { makeStyles } from './summaryBottomSheet.styles'
import { CASH_GAMES_SUMMARY_CONFIG, TOURNAMENTS_SUMMARY_CONFIG } from './summaryBottomSheet.constants'

// Types
export interface SummaryItem {
  title: string
  description: string
  value: string | React.ReactNode
  valueColor?: string
}

interface SummaryBottomSheetProps {
  isVisible?: boolean
  onClose?: () => void
  title?: string
  isTournament?: boolean
}

export const SummaryBottomSheet: React.FC<SummaryBottomSheetProps> = ({ isVisible, onClose, title = 'Summary details', isTournament }) => {
  const summaryItems = isTournament ? TOURNAMENTS_SUMMARY_CONFIG : CASH_GAMES_SUMMARY_CONFIG

  const dynamicHeight = 0.6

  const styles = makeStyles(dynamicHeight)

  const renderItem = ({ item, index }: { item: SummaryItem; index: number }) => {
    const isLastItem = index === summaryItems.length - 1
    const isFirstItem = index === 0
    return (
      <View style={[styles.itemContainer, isLastItem && styles.lastItem, isFirstItem && styles.firstItem]}>
        <View>
          {item?.title && <Text style={styles.itemTitle}>{item.title}</Text>}
          {item?.description && <Text style={styles.itemDescription}>{item.description}</Text>}
        </View>
        {!isLastItem && <View style={styles.SelectionBorder} />}
      </View>
    )
  }

  return (
    <SwipeModal
      tag={'summaryBottomSheet'}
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
          <Text style={styles.ModalTitle}>{title}</Text>
        </View>
        <CustomFlashList
          data={summaryItems}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.flashListContent}
        />
      </View>
    </SwipeModal>
  )
}
