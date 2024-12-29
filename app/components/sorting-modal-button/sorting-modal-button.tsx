import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { Icon } from '@baazi-games/rn-icomoon'

import { styles } from './sorting-modal-button.styles'

interface ISortingModalButton {
  selectedSortCategory: any
  onSortingModalShow: () => void
}

export const SortingModalButton = (props: ISortingModalButton) => {
  const { selectedSortCategory, onSortingModalShow } = props

  return (
    <TouchableOpacity style={styles.Container} onPress={onSortingModalShow}>
      <Text style={styles.ButtonText}>{selectedSortCategory}</Text>
      <Icon name={'table-arrow-down'} size={12} />
    </TouchableOpacity>
  )
}
