import React from 'react'
import { Text } from 'react-native'
import { Icon } from '@baazi-games/rn-icomoon'

import { styles } from './sorting-modal-button.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface ISortingModalButton {
  selectedSortCategory: any
  onSortingModalShow: () => void
}

export const SortingModalButton = (props: ISortingModalButton) => {
  const { selectedSortCategory, onSortingModalShow } = props

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onSortingModalShow}>
      <Text style={styles.ButtonText}>{selectedSortCategory}</Text>
      <Icon name={'table-arrow-down'} size={12} />
    </CustomTouchableOpacity>
  )
}
