import React, { useRef, useImperativeHandle, forwardRef, Ref } from 'react'
import { View, Text, Pressable } from 'react-native'
import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'
import classes from './sorting-modal.module.css'
import { fonts } from '@poker-shots/theme'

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

export const SortingModal = (props: ISortingModal, ref: Ref<SortingModalRef>) => {
  const { sortCategoriesList, selectedSortCategory, updateSelectedSortCategory } = props
  return (
    <div className={classes.ModalContainer}>
      <ul className={classes.list}>
        {sortCategoriesList?.map((item, index: number) => (
          <View key={index} style={{ $$css: true, _: classes.listItem }} onClick={() => updateSelectedSortCategory(item)}>
            <Text style={{fontFamily: fonts.regular}}>{item}</Text>
          </View>
        ))}
      </ul>
    </div>
  )
}
