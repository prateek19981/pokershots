// Library
import React from 'react'
import { Text, View, Modal } from 'react-native'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { useNavigation } from '@react-navigation/native'

// Assets
import { SVGS } from '@poker-shots/assets'

// Styles
import { styles } from './tag-creation-error-modal.styles'

// Constants
import { HEADING, SUB_HEADING, CANCEL_BUTTON_TEXT, REMOVE_BUTTON_TEXT } from './tag-creation-error-modal.constants'
import { ScreensMap } from '../../../constants/routes.constants'

interface TagCreationErrorModalProps {
  onUpdateIsTagCreationErrorModalVisible?: (value: boolean) => void
  isTagCreationErrorModalVisible?: boolean
}

export const TagCreationErrorModal: React.FC<TagCreationErrorModalProps> = (props) => {

  const navigation = useNavigation()
  const { onUpdateIsTagCreationErrorModalVisible, isTagCreationErrorModalVisible } = props

  const handleClose = () => {
    onUpdateIsTagCreationErrorModalVisible(false)
  }

  const handleRemoveClick = () => {
    onUpdateIsTagCreationErrorModalVisible(false)
    navigation.navigate(ScreensMap.EditDeleteTags.name)
  }

  return <Modal
    visible={!!isTagCreationErrorModalVisible}
    animationType="slide"
    transparent
    onRequestClose={handleClose}
  >
    <View style={styles.ModalContainer}>
      <View style={styles.ModalContent}>
        <View style={styles.ModalHeader}>
          <SVGS.HandTagInfoIcon/>
        </View>
        <View style={styles.InfoContainer}>
          <Text style={styles.Heading}>{HEADING}</Text>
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
  </Modal>
}
