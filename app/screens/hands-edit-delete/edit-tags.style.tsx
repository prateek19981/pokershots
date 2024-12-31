import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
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

  TagContainer: {
    marginTop: 16
  },

  TagItem: {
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

  TagNameContainer: {
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TagIcon: {
    height: 32,
    width: 32,
    marginRight: 8
  },
  ConfirmDelete: {
    height: 72,
    width: 72
  },

  TagText: {
    fontSize: 16
  },
  ActionContainer: {
    flexDirection: 'row',
    marginRight: 6
  },
  ActionButton: {
    marginLeft: 16
  },
  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black05,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  ModalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  ModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },

  ModalDelete: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },

  ModalBody: {
    marginBottom: 20,
    textAlign: 'center'
  },

  ModalInput: {
    borderWidth: 1,
    borderColor: colors.palette.greyCC,
    padding: 12,
    marginBottom: 16,
    borderRadius: 8
  },
  ModalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  ModalButton: {
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    width: 156,
    height: 48
  },

  EditModal: {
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

  BtnCancel: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.palette.black
  },

  BtnDelete: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },

  ModalButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },
  ModalCancelBtn: {
    color: colors.palette.black,
    fontSize: 16,
    textAlign: 'center'
  }
})
