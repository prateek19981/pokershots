// Library
import React from 'react'
import { Text, View, Modal, TouchableWithoutFeedback } from 'react-native'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { useNavigation } from '@react-navigation/native'
import { Api, AppConfig } from '@poker-shots/services'

// Assets
import { SVGS } from '@poker-shots/assets'

// Styles
import { makeStyles } from './tag-creation-error-modal.styles'

// Constants
import {
  HEADING,
  SUB_HEADING,
  CANCEL_BUTTON_TEXT,
  REMOVE_BUTTON_TEXT,
  SUB_HEADING_GAME_TABLE,
  OKAY_BUTTON_TEXT
} from './tag-creation-error-modal.constants'
import { ScreensMap } from '../../../constants/routes.constants'
import { AnalyzedTaggedHandsFilterResponse, GAME_TYPES } from '../../../screens/analyse-tagged-hands/analyse-tagged-hands.props'
import { useQuery } from '@tanstack/react-query'

interface TagCreationErrorModalProps {
  onUpdateIsTagCreationErrorModalVisible?: (value: boolean) => void
  isTagCreationErrorModalVisible?: boolean
  selectedGameType?: string
  onCloseIsTagCreationErrorModalVisible?: () => void
  isDarkTheme?: boolean
  errorMessage?: string
  onOpenReorderModal?: () => void
}

export const TagCreationErrorModal: React.FC<TagCreationErrorModalProps> = (props) => {
  const navigation = useNavigation()
  const {
    onUpdateIsTagCreationErrorModalVisible,
    isTagCreationErrorModalVisible,
    selectedGameType,
    errorMessage,
    isDarkTheme = false
  } = props
  const styles = makeStyles(isDarkTheme)

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      is_rival_hand: false
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const { data, isLoading, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: ['analyzed-tagged-hands-filters'],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const handleClose = () => {
    onUpdateIsTagCreationErrorModalVisible?.(false)
  }

  const handleRemoveClick = () => {
    onUpdateIsTagCreationErrorModalVisible?.(false)
    navigation.navigate(ScreensMap.EditDeleteTags.name, { data, selectedGameType })
  }

  return (
    <Modal visible={!!isTagCreationErrorModalVisible} transparent onRequestClose={handleClose}>
      <View style={styles.ModalContainer}>
        <TouchableWithoutFeedback onPress={handleClose}>
          <View style={styles.Backdrop} />
        </TouchableWithoutFeedback>
        <View style={styles.ModalContent}>
          {!isDarkTheme ? (
            <View style={styles.ModalHeader}>
              <SVGS.HandTagInfoIcon />
            </View>
          ) : null}
          <View style={styles.InfoContainer}>
            <Text style={styles.Heading}>{errorMessage || HEADING}</Text>
            <View style={isDarkTheme ? styles.SubHeadingContainer : {}}>
              <Text style={styles.Subheading}>{isDarkTheme ? SUB_HEADING_GAME_TABLE : SUB_HEADING}</Text>
            </View>
          </View>
          <View style={styles.ButtonContainer}>
            {isDarkTheme ? (
              <CustomTouchableOpacity style={styles.OkayButton} onPress={handleClose}>
                <Text style={styles.OkayButtonText}>{OKAY_BUTTON_TEXT}</Text>
              </CustomTouchableOpacity>
            ) : (
              <>
                <CustomTouchableOpacity style={styles.CancelButton} onPress={handleClose}>
                  <Text style={styles.CancelButtonText}>{CANCEL_BUTTON_TEXT}</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={styles.RemoveButton} onPress={handleRemoveClick}>
                  <Text style={styles.RemoveButtonText}>{REMOVE_BUTTON_TEXT}</Text>
                </CustomTouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  )
}
