import React, { useState, JSX } from 'react'
import { styles } from '../hand-listing-card.styles'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../../custom-image'
import { Text, View, Modal, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Tag, TagsResponse } from '../hand-listing.props'
import { Api, AppConfig } from '@poker-shots/services'
import { SaveTagResponse } from './hand-tagging-modal.props'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'

interface IHandTaggingModalProps {
  editingTag: boolean
  setEditingTag: React.Dispatch<React.SetStateAction<boolean>>
  handId: string
  onSaveBookmark: any
}
export const HandTaggingModal: React.FC<IHandTaggingModalProps> = (props: IHandTaggingModalProps) => {
  const queryClient = useQueryClient()
  const { editingTag, setEditingTag, handId, onSaveBookmark } = props

  const [tagState, setTagState] = useState({
    selectedTags: [] as Tag[],
    newTagName: ''
  })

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

  const handleCancelEdit = () => {
    setEditingTag(false)
  }

  const saveHandTags = async (): Promise<SaveTagResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_id: handId,
      added_tag_ids: tagState.selectedTags.map((tag) => tag.tag_id),
      ...(tagState.newTagName && { created_tag: tagState.newTagName })
    }
    const result = await Api.createUpdateUserTag(payload)
    setEditingTag(false)
    onSaveBookmark(true)
    return result?.msg as SaveTagResponse
  }

  const saveTagMutation = useMutation<SaveTagResponse, Error, void>({
    mutationFn: saveHandTags,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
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

  return (
    <Modal visible={!!editingTag} animationType="slide" transparent>
      <KeyboardAvoidingView style={styles.ModalContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.ModalContent}>
            <View style={styles.ModalHeader}>
              <CustomImage source={getImage('tag_icon')} resizeMode="contain" style={styles.TagIcon} />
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
                            <Text>{tag.tag}</Text>
                            <Text>X</Text>
                          </View>
                        )
                        : (
                          <Text style={styles.TagHolder}>{tag.tag}</Text>
                        )}
                    </CustomTouchableOpacity>
                  ))
                )}
            </View>
            <View style={styles.NewTagContainer}>
              <Text style={styles.NewTagHeading}>Create New Tag</Text>
              <TextInput
                style={styles.ModalInput}
                value={newTagName}
                autoFocus
                onChangeText={(text) => handleTagStateUpdate({ newTagName: text })}
                placeholder="Enter your tag name"
                placeholderTextColor="#646668"
              />
            </View>
            <View style={styles.ModalButtonContainer}>
              <CustomTouchableOpacity style={styles.EditModal} onPress={handleCancelEdit}>
                <Text style={styles.BtnCancel}>Cancel</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.ModalButton} onPress={handleSaveTag}>
                <Text style={styles.ModalButtonText}>Save</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  )
}
