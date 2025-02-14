import React, { useRef, useImperativeHandle, forwardRef, Ref } from 'react'
import { View, Text, Pressable } from 'react-native'
import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'

import { styles } from './sorting-modal.styles'

export interface SortingModalRef {
  show: () => void
  hide: () => void
}

interface ISortingModal {
  sortCategoriesList: string[]
  selectedSortCategory: string
  updateSelectedSortCategory: (newSortCategory) => void
}

export const SortingModal = forwardRef((props: ISortingModal, ref: Ref<SortingModalRef>) => {
  const { sortCategoriesList, selectedSortCategory, updateSelectedSortCategory } = props
  const modalRef = useRef<SwipeModalRef>(null)

  const hide = (): void => {
    modalRef.current?.hide()
  }

  const show = (): void => {
    modalRef.current?.show()
  }

  const updateSelection = (item) => {
    updateSelectedSortCategory(item)
    hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      tag={'SortingModal'}
      ref={modalRef}
      isVisible={false}
      showHeader={false}
      slideDirection={'bottom'}
      onModalHide={hide}
      onBackdropPress={hide}
      containerStyle={styles.ModalContainer}
      animationOffset={-500}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <Text style={styles.HeaderText}>{'Select to Sort'}</Text>
        </View>
        <View style={styles.ShadowLineBreak} />
        <View style={styles.SortingParentContainer}>
          {sortCategoriesList?.map((item, index: number) => {
            const isSelected = item === selectedSortCategory
            const customBorderBottomStyles = index !== sortCategoriesList.length - 1 ? styles.SortingItemLineBreak : {}
            return (
              <Pressable key={index} style={[styles.SortingItemContiner, customBorderBottomStyles]} onPress={() => updateSelection(item)}>
                <Text style={styles.SortingItemText}>{item}</Text>
                <Icon
                  name={isSelected ? 'radio-checked' : 'radio-unchecked'}
                  size={18}
                  color={isSelected ? colors.palette.blue04 : colors.palette.gre7A7}
                />
              </Pressable>
            )
          })}
        </View>
      </View>
    </SwipeModal>
  )
})
