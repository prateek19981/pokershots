import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  ModalInputFocused: {
    borderColor: colors.palette.blue67
  },

  DragContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom || 35
  },
  IconContainer: {
    borderWidth: 0.5, // Border thickness
    borderColor: colors.palette.greyE9E, // Border color
    borderRadius: 8, // Rounded corners
    backgroundColor: 'rgba(255, 255, 255, 0.16)', // Transparent white background
    padding: 4, // Adjust padding to match spacing
    alignItems: 'center',
    justifyContent: 'center'
  },
  InnerTag: {
    fontWeight: '600'
  },

  Flex: {
    flex: 1
  },

  DisabledSVG: {
    opacity: 0.5
  },

  header: {
    borderWidth: 1,
    height: 80,
    backgroundColor: colors.palette.blue04
  },

  DisabledButton: {
    flex: 1,
    backgroundColor: colors.palette.greyE9E,
    borderRadius: 8,
    height: 48
  },

  DisabledText: {
    color: colors.palette.black,
    fontSize: 14,
    textAlign: 'center'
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
    marginTop: 16,
    padding: 16,
    minHeight: '100%'
  },

  TagItem: {
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginVertical: 8,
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
    height: 24,
    width: 24
  },

  UpdateIcon: {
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
  DragButton: {
    marginTop: 4,
    marginLeft: 16
  },
  Backdrop: {
    ...StyleSheet.absoluteFillObject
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
    marginBottom: 8,
    borderRadius: 8
  },
  ButtonContainer: {
    padding: 4,
    justifyContent: 'flex-end'
  },

  ModalButtonContainer: {
    justifyContent: 'flex-end',
    flexDirection: 'row'
  },

  ModalButtonInnerContainer: {
    flexDirection: 'row',
    height: 70,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: colors.palette.greyF2,
    backgroundColor: colors.palette.white,
    padding: 8
  },
  ResetButton: {
    flex: 1,
    height: 45,
    marginRight: 16
  },
  ApplyButton: {
    flex: 1,
    height: 45
  },
  ApplyChangesButtonContainer: {
    backgroundColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  ApplyFilter: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 42
  },
  ResetChangesButtonContainer: {
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  ResetFilter: {
    fontSize: 14,
    color: colors.palette.blue04,
    fontFamily: fonts.medium,
    lineHeight: 42
  },
  ModalButton: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 48
  },

  disabledSaveButton: {
    flex: 1,
    backgroundColor: colors.palette.greyE9E,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 48,
    opacity: 1
  },

  disabledModalButtonText: {
    color: colors.palette.black,
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500'
  },

  TagLengthText: {
    alignSelf: 'flex-end',
    color: colors.palette.black,
    fontSize: 10,
    marginBottom: 16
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
  },
  footerContainer: {
    justifyContent: 'flex-end'
  },
  DraggableContainer: {
    flexGrow: 1
  }
})
