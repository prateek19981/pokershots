import { CustomImage, CustomTouchableOpacity, EmptyMessage, ListShimmerCardLoader, ScreenHeader } from '@poker-shots/components'
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, TextInput, Modal, KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { EditTagResponse, Tag } from '../../../hands-edit-delete/edit-tags.props'
import { Api, AppConfig } from '@poker-shots/services'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getImage, SVGS } from '@poker-shots/assets'
import { styles } from './reorder-modal.styles'
import DraggableFlatList from 'react-native-draggable-flatlist'
import WebModal from '../../../../components/web-modal'
import { Device } from '@poker-shots/utils'
import classes from './reorder-modal.module.css'
import { useQuery } from '@tanstack/react-query'
import { AnalyzedTaggedHandsFilterResponse, GAME_TYPES } from '../../analyse-tagged-hands.props'

const isWeb = Device.isWeb

const TAG_LENGTH_LIMIT = 10

export const ReorderModal = (props) => {
  const { data, closeModal, selectedGameType } = props

  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isInputFocussed, setIsInputFocussed] = useState(false)
  const [saveEnabled, setSaveEnabled] = useState(false)
  console.log({saveEnabled})

  const queryClient = useQueryClient()
  const [tagState, setTagState] = useState({
    editingTag: null as Tag | null,
    deletingTag: null as Tag | null,
    newTagName: '',
    isEditingTagLoading: false,
    isDeletingTagLoading: false
  })

  useEffect(() => {
    console.log({tagState})
    const editingTag = tagState.editingTag?.tag
    const newTag = tagState?.newTagName
    console.log({editingTag})
    console.log({newTag})
    newTagName.trim().length <= 0
    setSaveEnabled((editingTag && editingTag.trim() !== newTag.trim()) && (editingTag && newTagName.trim().length >= 0))

  }, [tagState])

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

  const { editingTag, deletingTag, newTagName, isEditingTagLoading, isDeletingTagLoading } = tagState
  const deletingCount = deletingTag?.hands_count
  const deletingTagName = deletingTag?.tag

  const [draggableData, setDraggableData] = useState(filtersData || data)
  const [prevData, setPrevData] = useState(data || [])

  const handleTagStateUpdate = (updates: Partial<typeof tagState>) => {
    setTagState((prev) => ({ ...prev, ...updates }))
  }

  const onCloseEditModal = () => setIsEditModalOpen(false)
  const onCloseDeleteModal = () => setIsDeleteModalOpen(false)

  useEffect(() => {
    setDraggableData(filtersData || data)
    setPrevData(filtersData || [])
  }, [filtersData])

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

  const reorderTagsMutation = useMutation<EditTagResponse, Error, void>({
    mutationFn: reorderUserTags,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
      closeModal()
    }
  })

  const editUserTag = async (): Promise<EditTagResponse> => {
    if (tagState.editingTag) {
      handleTagStateUpdate({
        isEditingTagLoading: true
      })
      const result = await Api.editUserTag({
        user_id: AppConfig.userId,
        tag_id: tagState.editingTag.tag_id,
        hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
        tag_name: tagState.newTagName.trim()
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
      setIsEditModalOpen(false)
      handleTagStateUpdate({
        isEditingTagLoading: false
      })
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
      setIsDeleteModalOpen(false)
      handleTagStateUpdate({
        isDeletingTagLoading: false
      })
    }
  })

  const getDeleteCountLabel = (deletingTagName, deletingCount) => {
    if (deletingCount === 0) {
      return <Text style={styles.ModalBody}>Do you want to continue?</Text>
    }
    if (deletingCount === 1) {
      return (
        <Text style={styles.ModalBody}>
          Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete {deletingCount} hand from the list.
          Do you want to continue?
        </Text>
      )
    }
    return (
      <Text style={styles.ModalBody}>
        Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete all {deletingCount} hands from the
        list. Do you want to continue?
      </Text>
    )
  }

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

  const [isSaving, setIsSaving] = useState(false)

  function getUpdatedLabel(str) {
    return str.length > 12 ? str.slice(0, 12) + '...' : str
  }

  const renderItem = useCallback(({ item, index, drag }) => {
    const isInternalTag = item?.is_internal
    const title = item.tag
    const updatedTitle = getUpdatedLabel(title)
    return (
      <View key={index} style={styles.TagItem}>
        <View style={styles.TagNameContainer}>
          <CustomImage source={getImage(!isInternalTag ? 'tag_icon' : 'pb_logo')} resizeMode="contain" style={styles.TagIcon} />
          <Text style={styles.TagText}>{updatedTitle}</Text>
        </View>
        <View style={styles.ActionContainer}>
          <CustomTouchableOpacity
            style={styles.ActionButton}
            onPress={() => {
              setIsEditModalOpen(true)
              return handleTagUpdates(item, 'edit')
            }}
            disabled={isInternalTag}
          >
            {isInternalTag ? null : <CustomImage source={getImage('edit_icon')} resizeMode="contain" style={styles.TagIcon} />}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            style={styles.ActionButton}
            onPress={() => {
              setIsDeleteModalOpen(true)
              return handleTagUpdates(item, 'delete')
            }}
            disabled={isInternalTag}
          >
            {isInternalTag ? null : <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.TagIcon} />}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.DragButton} onPressIn={drag}>
            <SVGS.DragIcon />
          </CustomTouchableOpacity>
        </View>
      </View>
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

  const onClickAppy = () => {
    setIsSaving(true)
    reorderTagsMutation.mutate()
  }

  const hasChanged = JSON.stringify(prevData) !== JSON.stringify(draggableData)
  if (isFetching) {
    return <ListShimmerCardLoader />
  }
  return (
    <View style={{ $$css: true, _: classes.reorderModalContainerWrapper }}>
      {isWeb
        ? (
          <ScrollView>
            <DraggableFlatList
              data={draggableData || []}
              renderItem={renderItem}
              activationDistance={10}
              onDragEnd={({ data }) => setDraggableData(data)}
              keyExtractor={(item, index) => `${index}_${item.id}`}
              contentContainerStyle={styles.TagContainer}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={EmptyView}
            />
          </ScrollView>
        )
        : (
          <View>
            <DraggableFlatList
              data={draggableData || []}
              renderItem={renderItem}
              activationDistance={10}
              onDragEnd={({ data }) => setDraggableData(data)}
              keyExtractor={(item, index) => `${index}_${item.id}`}
              contentContainerStyle={styles.TagContainer}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={EmptyView}
            />
          </View>
        )}

      <View style={styles.ButtonContainer}>
        <View style={styles.ModalButtonInnerContainer}>
          <View style={styles.ResetButton}>
            <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={onClickReset}>
              <Text style={styles.ResetFilter}>Reset</Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity
              style={!hasChanged || isSaving ? styles.DisabledButton : styles.ApplyChangesButtonContainer}
              onPress={onClickAppy}
            >
              <Text style={[styles.ApplyFilter, (!hasChanged || isSaving) && styles.DisabledText]}>{isSaving ? 'Saving...' : 'Save'}</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
      {isEditModalOpen && (
        <WebModal title="Edit your tag" isOpen={isEditModalOpen} headerStyles={styles.EditExtendedHeader} onClose={onCloseEditModal}>
          <View style={styles.ModalContent}>
            <View>
              <TextInput
                maxLength={TAG_LENGTH_LIMIT}
                style={[styles.ModalInput, isInputFocussed && { $$css: true, _: classes.modalInputFocused }]}
                value={newTagName}
                onChangeText={(text) => handleTagStateUpdate({ newTagName: text })}
                placeholder="Tag name"
                onFocus={() => setIsInputFocussed(true)}
                onBlur={() => setIsInputFocussed(false)}
              />
              <View>
                <Text style={styles.TagLengthText}>{`${newTagName.length}/10`}</Text>
              </View>
            </View>
            <View style={styles.ModalButtonContainer}>
              <CustomTouchableOpacity style={styles.EditModal} onPress={onCloseEditModal}>
                <Text style={styles.BtnCancel}>Cancel</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity
                disabled={!saveEnabled}
                style={(!saveEnabled) ? styles.disabledSaveButton : styles.ModalButton}
                onPress={() => handleTagUpdates(editingTag, 'save')}
              >
                <Text style={!saveEnabled ? styles.disabledModalButtonText : styles.ModalButtonText}>
                  {isEditingTagLoading ? 'Saving tag...' : 'Save'}
                </Text>
              </CustomTouchableOpacity>
            </View>
          </View>
        </WebModal>
      )}
      {isDeleteModalOpen && (
        <WebModal title="" isOpen={isDeleteModalOpen} headerStyles={styles.DeleteExtendedHeader} onClose={onCloseDeleteModal}>
          <View style={styles.ModalContainer}>
            <View style={styles.ModalContent}>
              <View style={styles.ModalDelete}>
                <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.ConfirmDelete} />
              </View>
              {getDeleteCountLabel(deletingTagName, deletingCount)}
              <View style={styles.ModalButtonContainer}>
                <CustomTouchableOpacity style={styles.EditModal} onPress={onCloseDeleteModal}>
                  <Text style={styles.ModalCancelBtn}>Cancel</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={styles.ModalButton} onPress={() => handleTagUpdates(deletingTag, 'confirm')}>
                  <Text style={styles.BtnDelete}>{isDeletingTagLoading ? 'Deleting tag...' : 'Yes, Delete'}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </WebModal>
      )}
    </View>
  )
}

export default ReorderModal
