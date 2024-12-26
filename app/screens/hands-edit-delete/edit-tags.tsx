import { CustomImage, ScreenHeader } from '@poker-shots/components'
import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native'
import { EditTagResponse, Tag, UserTagsResponse } from './edit-tags.props'
import { Api } from '@poker-shots/services'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ListShimmerCardLoader } from '../session-details'
import { getImage } from '@poker-shots/assets'
import { styles } from './edit-tags.style'

export const EditTagsScreen: React.FC = () => {
  const queryClient = useQueryClient()
  const [editingTag, setEditingTag] = useState<Tag | null>(null)
  const [deletingTag, setDeletingTag] = useState<Tag | null>(null)
  const [newTagName, setNewTagName] = useState('')
  const [isEditingTagLoading, setIsEditingTagLoading] = useState(false)
  const [isDeletingTagLoading, setIsDeletingTagLoading] = useState(false)

  // Fetch user tags
  const fetchUserTags = async (): Promise<UserTagsResponse> => {
    const result = await Api.getUserTags({
      user_id: '4045271'
    })
    setEditingTag(null)
    setNewTagName('')
    setDeletingTag(null)
    setIsEditingTagLoading(false)
    setIsDeletingTagLoading(false)
    return result?.msg as UserTagsResponse
  }

  const { data, isLoading } = useQuery<UserTagsResponse>({
    queryKey: ['get-user-tags'],
    queryFn: fetchUserTags
  })

  const editUserTag = async (): Promise<EditTagResponse> => {
    if (editingTag) {
      setIsEditingTagLoading(true)
      const result = await Api.editUserTag({
        user_id: '4045271',
        tag_id: editingTag.tag_id,
        tag_name: newTagName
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
      // Refetch the 'items' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
    }
  })

  const deleteUserTag = async (): Promise<EditTagResponse> => {
    if (deletingTag) {
      setIsDeletingTagLoading(true)
      const result = await Api.deleteUserTag({
        user_id: '4045271',
        tag_id: deletingTag.tag_id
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
      // Refetch the 'items' query after the mutation succeeds
      queryClient.invalidateQueries(['get-user-tags'])
    }
  })

  const handleEditTag = (tag: Tag) => {
    setEditingTag(tag)
    setNewTagName(tag.tag)
  }

  const handleSaveTag = () => {
    editTagMutation.mutate()
  }

  const handleCancelEdit = () => {
    setEditingTag(null)
    setNewTagName('')
  }

  const handleDeleteTag = (tag: Tag) => {
    setDeletingTag(tag)
  }

  const handleConfirmDelete = () => {
    deleteTagMutation.mutate()
  }

  const handleCancelDelete = () => {
    setDeletingTag(null)
  }

  if (isLoading) {
    return <ListShimmerCardLoader />
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title={'Edit Tags'} />
      <View style={styles.tagContainer}>
        {data?.map((tag, index) => (
          <View key={index} style={styles.tagItem}>
            <View style={styles.tagNameContainer}>
              <CustomImage source={getImage('tag_icon')} resizeMode="contain" style={styles.tagIcon} />
              <Text style={styles.tagText}>{tag.tag}</Text>
            </View>
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleEditTag(tag)}>
                <CustomImage source={getImage('edit_icon')} resizeMode="contain" style={styles.tagIcon} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleDeleteTag(tag)}>
                <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.tagIcon} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {editingTag && (
        <Modal visible={!!editingTag} animationType="slide" transparent>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Your Tag</Text>
              <TextInput style={styles.modalInput} value={newTagName} onChangeText={setNewTagName} placeholder="Tag name" />
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.editModal} onPress={handleCancelEdit}>
                  <Text style={styles.btncancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handleSaveTag}>
                  <Text style={styles.modalButtonText}>{isEditingTagLoading ? 'Saving tag...' : 'Save'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {deletingTag && (
        <Modal visible={!!deletingTag} animationType="slide" transparent>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalDelete}>
                <CustomImage source={getImage('delete_icon')} resizeMode="contain" style={styles.confirmDelete} />
              </View>
              <Text style={styles.modalBody}>Are you sure you want to delete the tag?</Text>
              <Text style={styles.modalBody}>{deletingTag.tag}</Text>
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.editModal} onPress={handleCancelDelete}>
                  <Text style={styles.modalCancelBtn}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handleConfirmDelete}>
                  <Text style={styles.btnDelete}>{isDeletingTagLoading ? 'Deleting tag...' : 'Delete'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  )
}

export default EditTagsScreen
