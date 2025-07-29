// Library
import React, { useEffect } from 'react'
import { Text, View } from 'react-native'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'

// Assets
import { SVGS } from '@poker-shots/assets'

// Styles
import { styles } from './tag-creation-error-modal.module.styles'

// Constants
import { SUB_HEADING, CANCEL_BUTTON_TEXT, REMOVE_BUTTON_TEXT } from './tag-creation-error-modal.constants'

interface TagCreationErrorModalProps {
  isTagCreationErrorModalVisible?: boolean
  onCloseIsTagCreationErrorModalVisible?: () => void
  onOpenReorderModal?: () => void
  selectedGameType?: string
  errorMessage?: string
}

export const TagCreationErrorModal: React.FC<TagCreationErrorModalProps> = (props) => {
  const { onCloseIsTagCreationErrorModalVisible, onOpenReorderModal, errorMessage } = props

  useEffect(() => {
    window.updateIsInSidebarBackdrop(true)
  }, [])

  const handleClose = () => {
    window.updateIsInSidebarBackdrop(false)
    onCloseIsTagCreationErrorModalVisible()
  }

  const handleRemoveClick = () => {
    onCloseIsTagCreationErrorModalVisible()
    if (onOpenReorderModal) {
      onOpenReorderModal()
    }
  }

  return (
    <View style={styles.ModalContainer}>
      <View style={styles.ModalContent}>
        <View style={styles.ModalHeader}>
          <SVGS.HandTagInfoIcon />
        </View>
        <View style={styles.InfoContainer}>
          <Text style={styles.Heading}>{errorMessage}</Text>
          <Text style={styles.Subheading}>{SUB_HEADING}</Text>
        </View>
        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity style={styles.CancelButton} onPress={handleClose}>
            <Text style={styles.CancelButtonText}>{CANCEL_BUTTON_TEXT}</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.RemoveButton} onPress={handleRemoveClick}>
            <Text style={styles.RemoveButtonText}>{REMOVE_BUTTON_TEXT}</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )
}
