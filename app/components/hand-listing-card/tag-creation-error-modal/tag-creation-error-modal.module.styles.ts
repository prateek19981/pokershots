import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({

  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black05,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },

  ModalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    padding: 16,
    flexDirection: 'column',
    alignItems: 'center',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },

  ModalHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  InfoContainer: {
    marginTop: 16,
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 32
  },

  Heading: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    letterSpacing: 0.08,
    color: colors.palette.grey373
  },

  Subheading: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: 0.07,
    color: colors.palette.grey373
  },

  ButtonContainer: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
    width: '100%'
  },

  CancelButton: {
    flex: 1,
    backgroundColor: colors.palette.white,
    color: colors.palette.black,
    height: 48,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderColor: colors.palette.blue67,
    borderRadius: 8,
    borderWidth: 1
  },

  RemoveButton: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    color: colors.palette.black,
    height: 48,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderRadius: 8,
    borderWidth: 1
  },

  RemoveButtonText: {
    color: colors.palette.white
  },

  CancelButtonText: {
    color: colors.palette.blue04
  }

})