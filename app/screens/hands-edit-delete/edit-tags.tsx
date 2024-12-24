
import { CustomImage, ScreenHeader } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import React, { useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native'

interface Tag {
  id: number
  name: string
}

const TAG_ICON = require('../../assets/images/tagged-hands/tag.webp')
const EDIT_ICON = require('../../assets/images/tagged-hands/edit.webp')
const DELETE_ICON = require('../../assets/images/tagged-hands/delete.webp')
const WARNING_ICON = require('../../assets/images/tagged-hands/warning.webp')

export const EditTagsScreen: React.FC = () => {
  const [mockTagData, setMockTagData] = useState<Tag[]>([
    { id: 1, name: 'Tag 1' },
    { id: 2, name: 'Tag 2' },
    { id: 3, name: 'Tag 3' },
    { id: 4, name: 'Tag 4' },
    { id: 5, name: 'Tag 5' },
    { id: 6, name: 'Tag 6' },
    { id: 7, name: 'Tag 7' },
    { id: 8, name: 'Tag 8' }
  ])
  const [editingTag, setEditingTag] = useState<Tag | null>(null)
  const [deletingTag, setDeletingTag] = useState<Tag | null>(null)

  const [newTagName, setNewTagName] = useState('')

  const handleEditTag = (tag: Tag) => {
    setEditingTag(tag)
    setNewTagName(tag.name)
  }

  const handleSaveTag = () => {
    if (editingTag) {
      const updatedTags = mockTagData.map((tag) =>
        tag.id === editingTag.id ? { ...tag, name: newTagName } : tag
      )
      setMockTagData(updatedTags)
      setEditingTag(null)
    }
  }

  const handleCancelEdit = () => {
    setEditingTag(null)
    setNewTagName('')
  }

  const handleDeleteTag = (tag: Tag) => {
    setDeletingTag(tag)
  }

  const handleConfirmDelete = () => {
    if (deletingTag) {
      const updatedTags = mockTagData.filter((tag) => tag.id !== deletingTag.id)
      setMockTagData(updatedTags)
      setDeletingTag(null)
    }
  }

  const handleCancelDelete = () => {
    setDeletingTag(null)
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title={'Edit Tags'} />
      <View style={styles.tagContainer}>
        {mockTagData.map((tag) => (
          <View key={tag.id} style={styles.tagItem}>
            <View style={styles.tagNameContainer}>
              <CustomImage source={TAG_ICON} resizeMode='contain' />
              <Text style={styles.tagText}>{tag.name}</Text>
            </View>
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleEditTag(tag)}>
                <CustomImage source={EDIT_ICON} resizeMode='contain' />

              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleDeleteTag(tag)}>
                <CustomImage source={DELETE_ICON} resizeMode='contain' />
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
              <TextInput
                style={styles.modalInput}
                value={newTagName}
                onChangeText={setNewTagName}
                placeholder="Tag name"
              />
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.editModal} onPress={handleCancelEdit}>
                  <Text style={styles.btncancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handleSaveTag}>
                  <Text style={styles.modalButtonText}>Save</Text>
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
                <CustomImage source={WARNING_ICON} resizeMode='contain' />
              </View>
              <Text style={styles.modalBody}>
                Are you sure you want to delete the tag ?
              </Text>
              <Text style={styles.modalBody}>{deletingTag.name}</Text>
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.editModal} onPress={handleCancelDelete}>
                  <Text style={styles.modalCancelBtn}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handleConfirmDelete}>
                  <Text style={styles.btnDelete}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  // header: {
  //   borderWidth: 1,
  //   height: 80,
  //   backgroundColor: colors.palette.blue04
  // },

  // heading: {
  //   color: colors.palette.white,
  //   textAlign: 'center',
  //   paddingTop: 50
  // },

  tagContainer: {
    marginTop: 16
  },

  tagItem: {
    alignItems: 'center',
    borderBottomColor: colors.palette.greyE5,
    borderColor: colors.palette.greyE9E,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    height: 64,
    justifyContent: 'space-between',
    margin: 10,
    marginBottom: 6,
    paddingVertical: 8
  },

  tagNameContainer: {
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  // tagIcon: {
  //   marginRight: 8
  // },
  tagText: {
    fontSize: 16
  },
  actionContainer: {
    flexDirection: 'row',
    marginRight: 6
  },
  actionButton: {
    marginLeft: 16
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black50,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },

  modalDelete: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20

  },

  modalBody: {
    marginBottom: 20,
    textAlign: 'center'
  },

  modalInput: {
    borderWidth: 1,
    borderColor: colors.palette.greyCC,
    padding: 12,
    marginBottom: 16,
    borderRadius: 8
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  modalButton: {
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    width: 156,
    height: 48
  },

  editModal: {
    backgroundColor: colors.palette.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    width: 156,
    height: 48,
    borderWidth: 1,
    color: colors.palette.black
  },

  btncancel: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.palette.black
  },

  btnDelete: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },

  modalButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },
  modalCancelBtn: {
    color: colors.palette.black,
    fontSize: 16,
    textAlign: 'center'
  }
})

export default EditTagsScreen