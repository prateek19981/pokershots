import React, { useState, useEffect } from 'react'
import { makeStyles } from '../hand-listing-card.styles'
import { LoaderView } from '@poker-shots/components'
import { Text, View, Modal, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Tag, TagsResponse } from '../hand-listing.props'
import { Api, AppConfig } from '@poker-shots/services'
import { SaveTagResponse } from './hand-tagging-modal.props'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import Entypo from '@expo/vector-icons/Entypo'
import AddHandTagIcon from '../../../assets/svgs/add-hand-tag-icon.svg.tsx'
import { colors } from '@poker-shots/theme'
import { Shadow } from 'react-native-shadow-2'
import HandTaggingModalTagIcon from '../../../assets/svgs/hand-tagged-modal-tag-icon.svg.tsx'
import { getSelectedTagIds } from './hand-listing-modal-helpers.ts'
import { usePokerShotSummaryFilter } from '../../../screens/pokershot-home/cash-section/use-poker-shot-summary-filter.tsx'

interface IHandTaggingModalProps {
  editingTag: boolean
  onUpdateIsEditingTag: (value: boolean) => void
  handId: string
  onSaveBookmark?: any
  isTournament?: boolean
  onUpdateIsTagCreationErrorModalVisible: (value: boolean) => void
  setErrorMessage?: (value: string) => void
  isDarkTheme?: boolean
  isRivalHand?: boolean
}

const TAG_LENGTH_LIMIT = 10

export const HandTaggingModal: React.FC<IHandTaggingModalProps> = (props: IHandTaggingModalProps) => {
  const queryClient = useQueryClient()
  const {
    editingTag,
    onUpdateIsEditingTag,
    handId,
    isTournament,
    onSaveBookmark,
    onUpdateIsTagCreationErrorModalVisible,
    setErrorMessage,
    isDarkTheme = false,
    isRivalHand
  } = props
  const [isInputFocussed, setIsInputFocussed] = useState(false)

  const [openInput, setOpenInput] = useState(false)
  const styles = makeStyles(isDarkTheme)

  const fetchUserTags = async (): Promise<TagsResponse> => {
    const result = await Api.getUserTags({
      user_id: AppConfig.userId,
      hand_id: handId,
      get_all_tags: true,
      hand_type: isTournament ? 'tour' : 'cash'
    })
    return result?.msg as TagsResponse
  }

  const { data: tagsData, isLoading } = useQuery<TagsResponse>({
    queryKey: [`get-user-tags-${handId}`],
    queryFn: fetchUserTags,
    enabled: editingTag
  })

  const [selectedTags, setSelectedTags] = useState([] as Tag[])
  const [prevTagsData, setPreTagsData] = useState([] as Tag[])
  const [newTag, setNewTag] = useState('')

  useEffect(() => {
    if (tagsData?.length) {
      const filteredData = tagsData?.filter((t) => t?.is_selected)
      setSelectedTags(filteredData)
      setPreTagsData(filteredData)
    }
  }, [tagsData])

  const handleOpenInput = () => {
    setOpenInput(true)
  }

  const handleCancelEdit = () => {
    onUpdateIsEditingTag(false)
    setOpenInput(false)
    setNewTag('')
  }

  const saveHandTags = async (): Promise<SaveTagResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_id: handId,
      hand_type: isTournament ? 'tour' : 'cash',
      added_tag_ids: selectedTags.map(getSelectedTagIds),
      is_rival_hand: isRivalHand,
      ...(newTag?.trim()?.length > 0 && { created_tag: newTag?.trim() })
    }
    const result = await Api.createUpdateUserTag(payload)
    onUpdateIsEditingTag(false)
    setOpenInput(false)
    onSaveBookmark(selectedTags.length !== 0 || newTag !== '')
    setNewTag('')
    return result?.msg as SaveTagResponse
  }

  const saveTagMutation = useMutation<SaveTagResponse, Error, void>({
    mutationFn: saveHandTags,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
    },
    onError: (e) => {
      setErrorMessage(e?.message)
      setOpenInput(false)
      setNewTag('')
      onUpdateIsTagCreationErrorModalVisible(true)
      onUpdateIsEditingTag(false)
    }
  })

  const handleSaveTag = () => {
    saveTagMutation.mutate()
  }

  const onTagSelect = (tag: Tag) => {
    if (selectedTags.includes(tag)) {
      const updatedTags = selectedTags.filter((t) => t.tag_id !== tag.tag_id)
      setSelectedTags(updatedTags)
    } else {
      const updatedTags = [...selectedTags, tag]
      setSelectedTags(updatedTags)
    }
  }
  const hasSelectedTagsChanged = JSON.stringify(prevTagsData) === JSON.stringify(selectedTags)
  const isButtonDisabled = hasSelectedTagsChanged && newTag?.trim()?.length === 0

  return (
    <Modal visible={!!editingTag} transparent onRequestClose={handleCancelEdit}>
      <KeyboardAvoidingView style={styles.ModalContainer} behavior={'padding'}>
        <TouchableWithoutFeedback onPress={handleCancelEdit}>
          <View style={styles.Backdrop} />
        </TouchableWithoutFeedback>
        <View style={styles.ModalContentContainer}>
          <View style={styles.ModalContent}>
            <View style={styles.ModalHeader}>
              <Text style={styles.ModalTitle}>Add Hand to existing tags</Text>
            </View>
            <View style={styles.TagAndNewTagContainer}>
              <View style={styles.TagsContainer}>
                {isLoading
                  ? (
                    <LoaderView color={colors.palette.black} size="medium" />
                  )
                  : (
                    tagsData?.map((tag: Tag, id: number) => (
                      <CustomTouchableOpacity onPress={() => onTagSelect(tag)} key={id} disabled={tag?.is_internal}>
                        {selectedTags.includes(tag)
                          ? (
                            <View style={styles.TagHolderSelected}>
                              <Text style={styles.SelectedTagText}>{tag.tag}</Text>
                              <Entypo name="cross" size={16} style={styles.CrossIcon} />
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
                <View style={[styles.NewTagContainerHeader, openInput ? styles.NewTagContainerHeaderOpen : {}]}>
                  <CustomTouchableOpacity onPress={handleOpenInput} style={styles.touchableContainer}>
                    <Text style={styles.NewTagHeading}>Create New Tag</Text>
                    {!openInput && (
                      <AddHandTagIcon height={24} width={24} color={isDarkTheme ? colors.palette.white : colors.palette.blue04} />
                    )}
                  </CustomTouchableOpacity>
                </View>
                {openInput && (
                  <View>
                    <TextInput
                      style={[styles.ModalInput, isInputFocussed && styles.ModalInputFocused]}
                      maxLength={TAG_LENGTH_LIMIT}
                      value={newTag}
                      onChangeText={(text) => {
                        setNewTag(text)
                      }}
                      placeholder="Enter your tag name"
                      placeholderTextColor="rgba(100, 102, 104, 0.4)"
                      selectionColor={isDarkTheme ? colors.palette.white : colors.palette.blue04}
                      onFocus={() => setIsInputFocussed(true)}
                      onBlur={() => setIsInputFocussed(false)}
                      autoFocus={isInputFocussed}
                    />
                    <View>
                      <Text style={styles.TagLengthText}>{`${newTag.length}/10`}</Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </View>
          <Shadow>
            <View style={styles.ModalButtonContainer}>
              <CustomTouchableOpacity style={styles.EditModal} onPress={handleCancelEdit}>
                <Text style={styles.BtnCancel}>Cancel</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity
                style={isButtonDisabled ? styles.disabledModalButton : styles.ModalButton}
                onPress={handleSaveTag}
                disabled={isButtonDisabled}
              >
                <Text style={isButtonDisabled ? styles.disabledModalButtonText : styles.ModalButtonText}>Save</Text>
              </CustomTouchableOpacity>
            </View>
          </Shadow>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}
