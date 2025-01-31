import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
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

  EmptyContainer: {
    flex: 1,
    justifyContent: 'center'
  },

  TagContainer: {
    flexGrow: 1,
    marginTop: 16,
    paddingHorizontal: 16
  },

  TagItem: {
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    flexDirection: 'row',
    shadowColor: colors.palette.greyE6B,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
    marginHorizontal: 1
  },

  TagNameContainer: {
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TagIcon: {
    height: 32,
    width: 32
  },
  ConfirmDelete: {
    height: 72,
    width: 72
  },

  TagText: {
    fontSize: 14,
    marginLeft: 8
  },
  ActionContainer: {
    flexDirection: 'row'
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
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    paddingHorizontal: 32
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
    flex: 1,
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 48
  },

  EditModal: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 48,
    marginRight: 16,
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
