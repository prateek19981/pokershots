import React, { useState, JSX } from 'react'
import { styles } from '../hand-listing-card.styles'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../../custom-image'
import { Text, View, Modal, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Tag, TagsResponse } from '../hand-listing.props'
import { Api, AppConfig } from '@poker-shots/services'
import { SaveTagResponse } from './hand-tagging-modal.props'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import Entypo from '@expo/vector-icons/Entypo'
import AnalyseTaggedHandIcon from '../../../assets/svgs/analyse-tagged-hand-icon.svg.tsx'
import AddHandTagIcon from '../../../assets/svgs/add-hand-tag-icon.svg.tsx'
import { colors } from '@poker-shots/theme'
import { Shadow } from 'react-native-shadow-2'
import HandTaggingModalTagIcon from '../../../assets/svgs/hand-tagged-modal-tag-icon.svg.tsx'

interface IHandTaggingModalProps {
  editingTag: boolean
  onUpdateIsEditingTag: (value: boolean) => void
  handId: string
  onSaveBookmark: any
  onUpdateIsTagCreationErrorModalVisible: (value: boolean) => void
}
export const HandTaggingModal: React.FC<IHandTaggingModalProps> = (props: IHandTaggingModalProps) => {
  const queryClient = useQueryClient()
  const { editingTag, onUpdateIsEditingTag, handId, onSaveBookmark, onUpdateIsTagCreationErrorModalVisible } = props

  const [tagState, setTagState] = useState({
    selectedTags: [] as Tag[],
    newTagName: ''
  })
  const [isInputFocussed, setIsInputFocussed] = useState(false)

  const [openInput, setOpenInput] = useState(false)

  const handleTagStateUpdate = (updates: Partial<typeof tagState>) => {
    setTagState((prev) => ({ ...prev, ...updates }))
  }
  const fetchUserTags = async (): Promise<TagsResponse> => {
    const result = await Api.getUserTags({ user_id: AppConfig.userId })
    return result?.msg as TagsResponse
  }

  const { data: tagsData, isLoading } = useQuery<TagsResponse>({
    queryKey: ['get-user-tags'],
    queryFn: fetchUserTags,
    enabled: editingTag
  })

  const handleOpenInput = () => {
    setOpenInput(true)
  }

  const handleCancelEdit = () => {
    onUpdateIsEditingTag(false)
  }

  const saveHandTags = async (): Promise<SaveTagResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_id: handId,
      added_tag_ids: tagState.selectedTags.map((tag) => tag.tag_id),
      ...(tagState.newTagName && { created_tag: tagState.newTagName })
    }
    const result = await Api.createUpdateUserTag(payload)
    onUpdateIsEditingTag(false)
    onSaveBookmark(true)
    return result?.msg as SaveTagResponse
  }

  const saveTagMutation = useMutation<SaveTagResponse, Error, void>({
    mutationFn: saveHandTags,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
    },
    onError: () => {
      onUpdateIsTagCreationErrorModalVisible(true)
      onUpdateIsEditingTag(false)
    }
  })

  const handleSaveTag = () => {
    saveTagMutation.mutate()
  }

  const onTagSelect = (tag: Tag) => {
    if (tagState.selectedTags.includes(tag)) {
      handleTagStateUpdate({ selectedTags: tagState.selectedTags.filter((t) => t.tag_id !== tag.tag_id) })
    } else {
      handleTagStateUpdate({ selectedTags: [...tagState.selectedTags, tag] })
    }
  }

  const { selectedTags, newTagName } = tagState

  const isButtonDisabled = selectedTags.length === 0  && tagState?.newTagName.length === 0

  return (
    <Modal visible={!!editingTag} animationType="slide" transparent onRequestClose={handleCancelEdit}>
      <KeyboardAvoidingView style={styles.ModalContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ backgroundColor: colors.palette.white, width: '100%' }}>
            <View style={styles.ModalContent}>
              <View style={styles.ModalHeader}>
                <HandTaggingModalTagIcon width={24} height={24} />
                <Text style={styles.ModalTitle}>Add Hand to existing tags</Text>
              </View>
              <View style={styles.TagsContainer}>
                {isLoading
                  ? (
                    <Text>Loading...</Text>
                  )
                  : (
                    tagsData?.map((tag: Tag, id: number) => (
                      <CustomTouchableOpacity onPress={() => onTagSelect(tag)} key={id}>
                        {selectedTags.includes(tag)
                          ? (
                            <View style={styles.TagHolderSelected}>
                              <Text style={styles.SelectedTagText}>{tag.tag}</Text>
                              <Entypo name="cross" size={20} style={styles.CrossIcon} />
                            </View>
                          )
                          : (
                            <View style={styles.TagHolder}>
                              <Text style={styles.TagText}>{tag.tag}</Text>
                            </View>
                          )}
                      </CustomTouchableOpacity>
                    ))
                  )}
              </View>
              <View style={styles.NewTagContainer}>
                <View style={styles.NewTagContainerHeader}>
                  <CustomTouchableOpacity onPress={handleOpenInput} style={styles.touchableContainer}>
                    <Text style={styles.NewTagHeading}>Create New Tag</Text>
                    {!openInput && <AddHandTagIcon height={24} width={24} />}
                  </CustomTouchableOpacity>
                </View>
                {openInput && (
                  <TextInput
                    style={[styles.ModalInput, isInputFocussed && styles.ModalInputFocused]}
                    maxLength={30}
                    value={newTagName}
                    onChangeText={(text) => {
                      setTagState((p) => ({ ...p, newTagName: text }))
                    }}
                    onFocus={() => setIsInputFocussed(true)}
                    onBlur={() => setIsInputFocussed(false)}
                    placeholder="Enter your tag name"
                    placeholderTextColor="rgba(100, 102, 104, 0.4)"
                  />
                )}
              </View>
            </View>
            <Shadow>
              <View style={styles.ModalButtonContainer}>
                <CustomTouchableOpacity style={styles.EditModal} onPress={handleCancelEdit}>
                  <Text style={styles.BtnCancel}>Cancel</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={isButtonDisabled ? styles.disabledModalButton : styles.ModalButton} onPress={handleSaveTag} disabled={isButtonDisabled}>
                  <Text style={isButtonDisabled ? styles.disabledModalButtonText : styles.ModalButtonText}>Save</Text>
                </CustomTouchableOpacity>
              </View>
            </Shadow>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  )
}
