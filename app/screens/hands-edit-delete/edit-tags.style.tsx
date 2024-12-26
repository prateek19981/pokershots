import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  header: {
    borderWidth: 1,
    height: 80,
    backgroundColor: colors.palette.blue04
  },

  heading: {
    color: colors.palette.white,
    textAlign: 'center',
    paddingTop: 50
  },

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
  tagIcon: {
    height: 32,
    width: 32,
    marginRight: 8
  },
  confirmDelete: {
    height: 72,
    width: 72
  },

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
    backgroundColor: colors.palette.black05,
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
