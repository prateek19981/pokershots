import { CustomImage, CustomTouchableOpacity, EmptyMessage, ListShimmerCardLoader, ScreenHeader } from '@poker-shots/components'
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native'
import { EditTagResponse, Tag } from './edit-tags.props'
import { Api, AppConfig } from '@poker-shots/services'
import {  useMutation, useQueryClient } from '@tanstack/react-query'
import { getImage, SVGS } from '@poker-shots/assets'
import { styles } from './edit-tags.style'
import DraggableFlatList from 'react-native-draggable-flatlist'
import WebModal from '../../components/web-modal'
import { useNavigation } from '@react-navigation/native'

export const EditTagsScreen: React.FC = (props) => {
  const {data, isWeb} = props?.route?.params || {}

  const queryClient = useQueryClient()
  const [tagState, setTagState] = useState({
    editingTag: null as Tag | null,
    deletingTag: null as Tag | null,
    newTagName: '',
    isEditingTagLoading: false,
    isDeletingTagLoading: false
  })

  const [draggableData, setDraggableData] = useState(data || [])
  const [prevData, setPrevData] = useState(data || [])
  const [isModalOpen, setIsModalOpen] = useState(true)
  // const [isEditModalOpen, setIsEditModalOpen] = useState(!!editingTag)
  const navigation = useNavigation()

  const closeModal = () => {
    setIsModalOpen(false)
    return navigation.goBack()
  }

  // const closeEditModal = () => {
  //   setIsEditModalOpen(false)
  //   return navigation.goBack()
  // }

  const handleTagStateUpdate = (updates: Partial<typeof tagState>) => {
    setTagState((prev) => ({ ...prev, ...updates }))
  }

  const platformBehaviour = Platform.OS === 'ios' ? 'padding' : 'height'

  useEffect(() => {
    setDraggableData(data || [])
    setPrevData(data || [])
  }, [data])

  const editUserTag = async (): Promise<EditTagResponse> => {
    if (tagState.editingTag) {
      handleTagStateUpdate({
        isEditingTagLoading: true
      })
      const result = await Api.editUserTag({
        user_id: AppConfig.userId,
        tag_id: tagState.editingTag.tag_id,
        tag_name: tagState.newTagName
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
        tag_id: tagState.deletingTag.tag_id
      })
      return result?.msg as EditTagResponse
    }
    return {
      kind: 'error',
      data: ['error']
    }
  }

  const reorderUserTags = async (): Promise<EditTagResponse> => {
    const tagOrderIds = draggableData.map(tag => tag?.tag_id
    )
    const payload = {user_id: AppConfig.userId, tag_order: tagOrderIds}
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

  // const handleEditTag = (tag: Tag) => {
  //   handleTagStateUpdate({
  //     editingTag: tag,
  //     newTagName: tag.tag
  //   })
  // }

  // const handleSaveTag = () => {
  //   editTagMutation.mutate()
  // }

  // const handleCancelEdit = () => {
  //   handleTagStateUpdate({
  //     editingTag: null,
  //     newTagName: ''
  //   })
  // }

  // const handleDeleteTag = (tag: Tag) => {
  //   handleTagStateUpdate({
  //     deletingTag: tag
  //   })
  // }

  // const handleConfirmDelete = () => {
  //   deleteTagMutation.mutate()
  // }

  // const handleCancelDelete = () => {
  //   handleTagStateUpdate({
  //     deletingTag: null
  //   })
  // }

  const getDeleteCountLabel = (deletingTagName, deletingCount) => {
    if (deletingCount === 0) {
      return <Text style={styles.ModalBody}>Do you want to continue?</Text>
    }
    if (deletingCount === 1) {
      return (
        <Text style={styles.ModalBody}>
          Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete {deletingCount} hand from the list. Do you want to continue?
        </Text>
      )
    }
    return (
      <Text style={styles.ModalBody}>
        Removing <Text style={styles.InnerTag}>{`"${deletingTagName}"`}</Text> will permanently delete all {deletingCount} hands from the list. Do you want to continue?
      </Text>
    )
  }

  const { editingTag, deletingTag, newTagName, isEditingTagLoading, isDeletingTagLoading } = tagState
  const deletingCount = deletingTag?.hands_count
  const deletingTagName =  deletingTag?.tag
  const [isSaving, setIsSaving] = useState(false)

  const renderItem = useCallback(
    ({ item, index, drag }) => {
      const isInternalTag = item?.is_internal
      return (
        <View key={index} style={styles.TagItem}>
          <View style={styles.TagNameContainer}>
            <CustomImage source={getImage('tag_icon')} resizeMode="contain" style={styles.TagIcon} />
            <Text style={styles.TagText}>{item.tag}</Text>
          </View>
          <View style={styles.ActionContainer}>
            <CustomTouchableOpacity style={[styles.ActionButton, isInternalTag && styles.DisabledSVG]} onPress={() => handleTagUpdates(item, 'edit')} disabled={isInternalTag}>
              <CustomImage source={getImage('edit_icon')} resizeMode="contain" style={styles.TagIcon} />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity style={[styles.ActionButton, isInternalTag && styles.DisabledSVG]} onPress={() => handleTagUpdates(item, 'delete')} disabled={isInternalTag}>
              <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.TagIcon} />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity style={styles.DragButton} onPressIn={drag}>
              <SVGS.DragIcon />
            </CustomTouchableOpacity>
          </View>
        </View>
      )},
    []
  )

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

  const hasChanged =  JSON.stringify(prevData) !== JSON.stringify(draggableData)

  const renderWebData = () => (
    <>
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
      <View style={styles.ButtonContainer}>
        <View style={styles.ModalButtonInnerContainer} >
          <View style={styles.ResetButton}>
            <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={onClickReset}>
              <Text style={styles.ResetFilter}>Reset</Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity style={(!hasChanged || isSaving) ? styles.DisabledButton : styles.ApplyChangesButtonContainer} onPress={onClickAppy}>
              <Text style={[styles.ApplyFilter, (!hasChanged || isSaving) && styles.DisabledText]}>{isSaving ? 'Saving...' : 'Save'}</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View></>
  )

  // const renderEditData = () => {
  //   <View style={styles.ModalContent}>
  //     <Text style={styles.ModalTitle}>Edit Your Tag</Text>
  //     <TextInput
  //       style={styles.ModalInput}
  //       value={newTagName}
  //       onChangeText={(text) => handleTagStateUpdate({ newTagName: text })}
  //       placeholder="Tag name"
  //     />
  //     <View style={styles.ModalButtonContainer}>
  //       <CustomTouchableOpacity style={styles.EditModal} onPress={() => handleTagUpdates(null, 'cancel')}>
  //         <Text style={styles.BtnCancel}>Cancel</Text>
  //       </CustomTouchableOpacity>
  //       <CustomTouchableOpacity style={styles.ModalButton} onPress={() => handleTagUpdates(editingTag, 'save')}>
  //         <Text style={styles.ModalButtonText}>{isEditingTagLoading ? 'Saving tag...' : 'Save'}</Text>
  //       </CustomTouchableOpacity>
  //     </View>
  //   </View>
  // }

  return (
    <View style={styles.Container}>
      {isWeb
        ? <WebModal title='Edit/Reorder Tags' isOpen={isModalOpen}
          onClose={closeModal} children={renderWebData()}/>
        : <View style={styles.DraggableContainer}>
          <ScreenHeader title={'Edit Tags'} />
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
        </View>}

      {!isWeb && <View style={styles.ButtonContainer}>
        <View style={styles.ModalButtonInnerContainer} >
          <View style={styles.ResetButton}>
            <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={onClickReset}>
              <Text style={styles.ResetFilter}>Reset</Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity style={!hasChanged ? styles.DisabledButton : styles.ApplyChangesButtonContainer} onPress={onClickAppy}>
              <Text style={[styles.ApplyFilter, !hasChanged && styles.DisabledText]}>Save</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>}

      {editingTag && !isWeb && (
        <Modal visible={!!editingTag} animationType='slide' transparent>
          <KeyboardAvoidingView style={styles.ModalContainer} behavior={platformBehaviour}>
            <View style={styles.ModalContent}>
              <Text style={styles.ModalTitle}>Edit Your Tag</Text>
              <TextInput
                style={styles.ModalInput}
                value={newTagName}
                onChangeText={(text) => handleTagStateUpdate({ newTagName: text })}
                placeholder="Tag name"
              />
              <View style={styles.ModalButtonContainer}>
                <CustomTouchableOpacity style={styles.EditModal} onPress={() => handleTagUpdates(null, 'cancel')}>
                  <Text style={styles.BtnCancel}>Cancel</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={styles.ModalButton} onPress={() => handleTagUpdates(editingTag, 'save')}>
                  <Text style={styles.ModalButtonText}>{isEditingTagLoading ? 'Saving tag...' : 'Save'}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      )}

      {/* {isWeb && <WebModal title='Edit your tag' isOpen={isEditModalOpen} onClose={closeEditModal} children={renderEditData()} />} */}

      {deletingTag && (
        <Modal visible={!!deletingTag} animationType="slide" transparent>
          <View style={styles.ModalContainer}>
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
