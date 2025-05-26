import { CustomImage, CustomTouchableOpacity, EmptyMessage, ListShimmerCardLoader, LoaderView, ScreenHeader } from '@poker-shots/components'
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, TextInput, Modal, KeyboardAvoidingView, Platform, TouchableWithoutFeedback } from 'react-native'
import { EditTagResponse, Tag } from './edit-tags.props'
import { Api, AppConfig } from '@poker-shots/services'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getImage, SVGS } from '@poker-shots/assets'
import { styles } from './edit-tags.style'
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist'
import { useNavigation } from '@react-navigation/native'
import { AnalyzedTaggedHandsFilterResponse, GAME_TYPES } from '../analyse-tagged-hands/analyse-tagged-hands.props'
import { colors } from '@poker-shots/theme'

const TAG_LENGTH_LIMIT = 10

export const EditTagsScreen: React.FC = (props) => {
  const { data, selectedGameType } = props?.route?.params || {}

  const queryClient = useQueryClient()
  const [tagState, setTagState] = useState({
    editingTag: null as Tag | null,
    deletingTag: null as Tag | null,
    newTagName: '',
    isEditingTagLoading: false,
    isDeletingTagLoading: false
  })

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      get_all_tags: true,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      is_rival_hand: false
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const {
    data: filtersData,
    isLoading,
    isFetching,
    refetch
  } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: [`analyzed-tagged-hands-filters-${selectedGameType}`],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const [draggableData, setDraggableData] = useState(filtersData || data)
  const [prevData, setPrevData] = useState(filtersData || [])
  const navigation = useNavigation()
  const [isInputFocussed, setIsInputFocussed] = useState(false)
  const [saveEnabled, setSaveEnabled] = useState(false)

  const handleTagStateUpdate = (updates: Partial<typeof tagState>) => {
    setTagState((prev) => ({ ...prev, ...updates }))
  }

  const platformBehaviour = Platform.OS === 'ios' ? 'padding' : 'height'
  useEffect(() => {
    console.log({tagState})
    const editingTag = tagState.editingTag?.tag
    const newTag = tagState?.newTagName
    console.log({editingTag})
    console.log({newTag})
    newTagName.trim().length <= 0
    setSaveEnabled((editingTag && editingTag.trim() !== newTag.trim()) && (editingTag && newTagName.trim().length >= 0))

  }, [tagState])

  useEffect(() => {
    setDraggableData(filtersData || data)
    setPrevData(filtersData || [])
  }, [filtersData])

  const editUserTag = async (): Promise<EditTagResponse> => {
    if (tagState.editingTag) {
      handleTagStateUpdate({
        isEditingTagLoading: true
      })
      const result = await Api.editUserTag({
        user_id: AppConfig.userId,
        tag_id: tagState.editingTag.tag_id,
        tag_name: tagState.newTagName.trim(),
        hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour'
      })
      handleTagStateUpdate({
        isEditingTagLoading: false,
        editingTag: null
      })
      return result?.msg as EditTagResponse
    }
    return {
      kind: 'error',
      data: ['error']
    }
  }

  const editTagMutation = useMutation<EditTagResponse, Error, void>({
    mutationFn: editUserTag,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
    }
  })

  const deleteUserTag = async (): Promise<EditTagResponse> => {
    if (tagState.deletingTag) {
      handleTagStateUpdate({
        isDeletingTagLoading: true
      })
      const result = await Api.deleteUserTag({
        user_id: AppConfig.userId,
        tag_id: tagState.deletingTag.tag_id,
        hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour'
      })
      handleTagStateUpdate({
        isDeletingTagLoading: false,
        deletingTag: null
      })
      return result?.msg as EditTagResponse
    }
    return {
      kind: 'error',
      data: ['error']
    }
  }

  const reorderUserTags = async (): Promise<EditTagResponse> => {
    const tagOrderIds = draggableData.map((tag) => tag?.tag_id)
    const payload = {
      user_id: AppConfig.userId,
      tag_order: tagOrderIds,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour'
    }
    if (draggableData) {
      const result = await Api.reorderUserTags(payload)
      setPrevData(draggableData)
      return result?.msg as EditTagResponse
    }
    return {
      kind: 'error',
      data: ['error']
    }
  }

  const deleteTagMutation = useMutation<EditTagResponse, Error, void>({
    mutationFn: deleteUserTag,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
      navigation.goBack()
    }
  })

  const reorderTagsMutation = useMutation<EditTagResponse, Error, void>({
    mutationFn: reorderUserTags,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
      navigation.goBack()
    }
  })

  const handleTagUpdates = useCallback((tag: Tag | null, action: string) => {
    switch (action) {
      case 'edit':
        handleTagStateUpdate({
          editingTag: tag,
          newTagName: tag.tag
        })
        break

      case 'save':
        editTagMutation.mutate()
        break

      case 'cancel':
        handleTagStateUpdate({
          editingTag: null,
          deletingTag: null,
          newTagName: ''
        })
        break

      case 'delete':
        handleTagStateUpdate({
          deletingTag: tag
        })
        break

      case 'confirm':
        deleteTagMutation.mutate()
        break

      default:
        break
    }
  }, [])

  const getDeleteCountLabel = (deletingTagName, deletingCount) => {
    if (deletingCount === 0) {
      return <Text style={styles.ModalBody}>Do you want to continue?</Text>
    }
    if (deletingCount === 1) {
      return (
        <Text style={styles.ModalBody}>
          Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete {deletingCount} tagged hand from
          the list. Do you want to continue?
        </Text>
      )
    }
    return (
      <Text style={styles.ModalBody}>
        Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete all {deletingCount} tagged hand(s)
        from the list. Do you want to continue?
      </Text>
    )
  }

  const { editingTag, deletingTag, newTagName, isEditingTagLoading, isDeletingTagLoading } = tagState
  const deletingCount = deletingTag?.hands_count
  const deletingTagName = deletingTag?.tag
  const [isSaving, setIsSaving] = useState(false)

  const renderItem = useCallback(({ item, index, drag }) => {
    const isInternalTag = item?.is_internal
    return (
      <ScaleDecorator>
        <View key={index} style={styles.TagItem}>
          <View style={styles.TagNameContainer}>
            <CustomImage source={getImage(!isInternalTag ? 'tag_icon' : 'pb_logo')} resizeMode="contain" style={styles.TagIcon} />
            <Text style={styles.TagText}>{item.tag}</Text>
          </View>
          <View style={styles.ActionContainer}>
            <CustomTouchableOpacity
              style={[styles.ActionButton, isInternalTag && styles.DisabledSVG]}
              onPress={() => handleTagUpdates(item, 'edit')}
              disabled={isInternalTag}
            >
              {isInternalTag ? null : <CustomImage source={getImage('edit_icon')} resizeMode="contain" style={styles.UpdateIcon} />}
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={[styles.ActionButton, isInternalTag && styles.DisabledSVG]}
              onPress={() => handleTagUpdates(item, 'delete')}
              disabled={isInternalTag}
            >
              {!isInternalTag ? <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.UpdateIcon} /> : null}
            </CustomTouchableOpacity>
            <CustomTouchableOpacity style={styles.DragButton} onPressIn={drag}>
              <SVGS.DragIcon />
            </CustomTouchableOpacity>
          </View>
        </View>
      </ScaleDecorator>
    )
  }, [])

  const EmptyView = () => (
    <View style={styles.EmptyContainer}>
      <EmptyMessage />
    </View>
  )

  const onClickReset = () => {
    setDraggableData(prevData)
  }

  const hasChanged = JSON.stringify(prevData) !== JSON.stringify(draggableData)

  const onClickAppy = () => {
    if (hasChanged) {
      setIsSaving(true)
      reorderTagsMutation.mutate()
    }
  }
  if (isFetching) {
    return <ListShimmerCardLoader />
  }

  const isSaveDisabled = newTagName.trim().length <= 0

  return (
    <View style={styles.Container}>
      <View style={styles.DraggableContainer}>
        <ScreenHeader title={'Edit/Reorder Tags'} />
        <View style={styles.Flex}>
          <DraggableFlatList
            data={draggableData || []}
            renderItem={renderItem}
            activationDistance={10}
            onDragEnd={({ data }) => setDraggableData(data)}
            keyExtractor={(item, index) => `${index}_${item.id}`}
            contentContainerStyle={styles.TagContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={EmptyView}
            bounces={false}
          />
        </View>
      </View>

      <View style={styles.ButtonContainer}>
        <View style={styles.ModalButtonInnerContainer}>
          <View style={styles.ResetButton}>
            <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={onClickReset}>
              <Text style={styles.ResetFilter}>Reset</Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity
              disabled={!hasChanged}
              style={!hasChanged ? styles.DisabledButton : styles.ApplyChangesButtonContainer}
              onPress={onClickAppy}
            >
              <Text style={[styles.ApplyFilter, !hasChanged && styles.DisabledText]}>Save</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>

      {editingTag && (
        <Modal visible={!!editingTag} transparent>
          <KeyboardAvoidingView style={styles.ModalContainer} behavior={platformBehaviour}>
            <TouchableWithoutFeedback onPress={() => handleTagUpdates(null, 'cancel')}>
              <View style={styles.Backdrop} />
            </TouchableWithoutFeedback>
            <View style={styles.ModalContent}>
              <Text style={styles.ModalTitle}>Edit Your Tag</Text>
              <View>
                <TextInput
                  maxLength={TAG_LENGTH_LIMIT}
                  style={[styles.ModalInput, isInputFocussed && styles.ModalInputFocused]}
                  value={newTagName}
                  onChangeText={(text) => handleTagStateUpdate({ newTagName: text })}
                  placeholder="Tag name"
                  selectionColor={colors.palette.blue67}
                  onFocus={() => setIsInputFocussed(true)}
                  onBlur={() => setIsInputFocussed(false)}
                  autoFocus={isInputFocussed}
                />
                <View>
                  <Text style={styles.TagLengthText}>{`${newTagName.length}/10`}</Text>
                </View>
              </View>
              <View style={styles.ModalButtonContainer}>
                <CustomTouchableOpacity style={styles.EditModal} onPress={() => handleTagUpdates(null, 'cancel')}>
                  <Text style={styles.BtnCancel}>Cancel</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity
                  disabled={isSaveDisabled || !saveEnabled}
                  style={(isSaveDisabled || !saveEnabled) ? styles.disabledSaveButton : styles.ModalButton}
                  onPress={() => handleTagUpdates(editingTag, 'save')}
                >
                  <Text style={(isSaveDisabled || !saveEnabled) ? styles.disabledModalButtonText : styles.ModalButtonText}>
                    {isEditingTagLoading ? 'Saving tag...' : 'Save'}
                  </Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      )}

      {deletingTag && (
        <Modal visible={!!deletingTag} transparent>
          <View style={styles.ModalContainer}>
            <TouchableWithoutFeedback onPress={() => handleTagUpdates(null, 'cancel')}>
              <View style={styles.Backdrop} />
            </TouchableWithoutFeedback>
            <View style={styles.ModalContent}>
              <View style={styles.ModalDelete}>
                <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.ConfirmDelete} />
              </View>
              {getDeleteCountLabel(deletingTagName, deletingCount)}
              <View style={styles.ModalButtonContainer}>
                <CustomTouchableOpacity style={styles.EditModal} onPress={() => handleTagUpdates(null, 'cancel')}>
                  <Text style={styles.ModalCancelBtn}>Cancel</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={styles.ModalButton} onPress={() => handleTagUpdates(deletingTag, 'confirm')}>
                  <Text style={styles.BtnDelete}>{isDeletingTagLoading ? 'Deleting tag...' : 'Yes, Delete'}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  )
}

export default EditTagsScreen
