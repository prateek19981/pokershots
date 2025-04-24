import React from 'react'
import { Text } from 'react-native'
import { Icon } from '@baazi-games/rn-icomoon'

import { styles } from './sorting-modal-button.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface ISortingModalButton {
  selectedSortCategory: any
  onSortingModalShow: () => void
  isFilterChanged?: boolean
}

export const SortingModalButton = (props: ISortingModalButton) => {
  const { selectedSortCategory, onSortingModalShow, isFilterChanged = false, isSortModalOpen } = props
  console.log({isSortModalOpen})

  return (
    <CustomTouchableOpacity style={[styles.Container, isFilterChanged && styles.ActiveContainer]} onPress={onSortingModalShow}>
      <Text style={[styles.ButtonText, isFilterChanged && styles.ActiveButtontext]}>{selectedSortCategory}</Text>
      {!isSortModalOpen ? <Icon name={'table-arrow-down'} size={12} /> : <Icon name={'table-arrow-up'} size={12} />}
    </CustomTouchableOpacity>
  )
}
