import React, { useState, useEffect, forwardRef } from 'react'
import { Text } from 'react-native'
import { Icon } from '@baazi-games/rn-icomoon'

import { styles } from './sorting-modal-button.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface ISortingModalButton {
  selectedSortCategory: any
  onSortingModalShow: () => void
  isFilterChanged?: boolean
}

export const SortingModalButton = forwardRef((props: ISortingModalButton, ref) => {
  const { selectedSortCategory, onSortingModalShow, isSortModalOpen} = props
  const [isDefaultCategory, setIsDefaultCategory] = useState(false)
  const handlePress = () => {
    onSortingModalShow()
  }
  useEffect(() => {
    if (selectedSortCategory === 'Latest to oldest') {
      setIsDefaultCategory(true)
    }
    else {
      setIsDefaultCategory(false)
    }

  }, [selectedSortCategory])

  return (
    <CustomTouchableOpacity
      style={[styles.Container, !isDefaultCategory && styles.ActiveContainer]}
      onPress={handlePress}
      ref={ref}
    >
      <Text style={[styles.ButtonText, !isDefaultCategory && styles.ActiveButtontext]}>
        {selectedSortCategory}
      </Text>
      {!isSortModalOpen ? <Icon name={'table-arrow-down'} size={12} /> : <Icon name={'table-arrow-up'} size={12} />}
    </CustomTouchableOpacity>
  )
})