import { CustomImage, CustomTouchableOpacity, EmptyMessage, ListShimmerCardLoader, ScreenHeader } from '@poker-shots/components'
import React, { useCallback, useState } from 'react'
import { View, Text, TextInput, Modal, FlatList, KeyboardAvoidingView, Platform } from 'react-native'
import { EditTagResponse, Tag, UserTagsResponse } from './edit-tags.props'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getImage } from '@poker-shots/assets'
import { styles } from './edit-tags.style'

export const EditTagsScreen: React.FC = () => {
  const queryClient = useQueryClient()
  const [tagState, setTagState] = useState({
    editingTag: null as Tag | null,
    deletingTag: null as Tag | null,
    newTagName: '',
    isEditingTagLoading: false,
    isDeletingTagLoading: false
  })

  const handleTagStateUpdate = (updates: Partial<typeof tagState>) => {
    setTagState((prev) => ({ ...prev, ...updates }))
  }

  const platformBehaviour = Platform.OS === 'ios' ? 'padding' : 'height'

  // Fetch user tags
  const fetchUserTags = async (): Promise<UserTagsResponse> => {
    const result = await Api.getUserTags({
      user_id: AppConfig.userId
    })
    handleTagStateUpdate({
      editingTag: null,
      deletingTag: null,
      newTagName: '',
      isEditingTagLoading: false,
      isDeletingTagLoading: false
    })
    return result?.msg as UserTagsResponse
  }

  const { data, isLoading } = useQuery<UserTagsResponse>({
    queryKey: ['get-user-tags'],
    queryFn: fetchUserTags
  })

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

  const deleteTagMutation = useMutation<EditTagResponse, Error, void>({
    mutationFn: deleteUserTag,
    onSuccess: () => {
      // Refetch the 'get-user-tags' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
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

  const { editingTag, deletingTag, newTagName, isEditingTagLoading, isDeletingTagLoading } = tagState

  const renderItem = useCallback(
    ({ item, index }) => (
      <View key={index} style={styles.TagItem}>
        <View style={styles.TagNameContainer}>
          <CustomImage source={getImage('tag_icon')} resizeMode="contain" style={styles.TagIcon} />
          <Text style={styles.TagText}>{item.tag}</Text>
        </View>
        <View style={styles.ActionContainer}>
          <CustomTouchableOpacity style={styles.ActionButton} onPress={() => handleTagUpdates(item, 'edit')}>
            <CustomImage source={getImage('edit_icon')} resizeMode="contain" style={styles.TagIcon} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ActionButton} onPress={() => handleTagUpdates(item, 'delete')}>
            <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.TagIcon} />
          </CustomTouchableOpacity>
        </View>
      </View>
    ),
    []
  )

  const EmptyView = () => (
    <View style={styles.EmptyContainer}>
      <EmptyMessage />
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Edit Tags'} />
      {isLoading
        ? (
          <>
            <ListShimmerCardLoader />
            <ListShimmerCardLoader />
            <ListShimmerCardLoader />
          </>
        )
        : (
          <FlatList
            data={data || []}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}_${item.id}`}
            contentContainerStyle={styles.TagContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={EmptyView}
          />
        )}

      {editingTag && (
        <Modal visible={!!editingTag} animationType="slide" transparent>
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

      {deletingTag && (
        <Modal visible={!!deletingTag} animationType="slide" transparent>
          <View style={styles.ModalContainer}>
            <View style={styles.ModalContent}>
              <View style={styles.ModalDelete}>
                <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.ConfirmDelete} />
              </View>
              <Text style={styles.ModalBody}>Removing “{deletingTag.tag}” will delete it from your saved list?</Text>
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
