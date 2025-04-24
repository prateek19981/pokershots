import React, { useEffect, useRef } from 'react'
import { View, Text } from 'react-native'
import { styles } from './sorting-modal.styles'
import classes from './sorting-modal.module.css'
import { fonts } from '@poker-shots/theme'

interface ISortingModal {
  sortCategoriesList: string[]
  selectedSortCategory: string
  updateSelectedSortCategory: (newSortCategory) => void
  isOpen: boolean
  onClose: () => void
  buttonRef?: React.RefObject<any> // Reference to the button that opens the modal
}

export const SortingModal = (props: ISortingModal) => {
  const { sortCategoriesList, selectedSortCategory, updateSelectedSortCategory, isOpen, onClose, buttonRef } = props
  const modalRef = useRef(null)

  useEffect(() => {
    // Function to handle clicks outside the modal
    const handleClickOutside = (event) => {
      // Check if click is outside the modal AND not on the button that opens the modal
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        !(buttonRef && buttonRef.current && buttonRef.current.contains(event.target))
      ) {
        onClose()
      }
    }

    // Add event listener when the modal is open
    if (isOpen) {
      // Use setTimeout to ensure this runs after the current event loop
      // This prevents the click that opens the modal from immediately closing it
      setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside)
      }, 0)
    }

    // Clean up the event listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose, buttonRef])

  if (!isOpen) return null

  return (
    <div className={classes.ModalContainer} ref={modalRef}>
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