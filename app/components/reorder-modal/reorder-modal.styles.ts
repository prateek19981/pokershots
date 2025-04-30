import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom || 35
  } as ViewStyle,

  HeaderContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16
  } as ViewStyle,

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

  ShadowLineBreak: {
    height: 1,
    backgroundColor: colors.palette.greyF2,
    shadowOpacity: 0.1,
    shadowOffset: {
      width: 0,
      height: 1
    },
    elevation: 10
  } as ViewStyle,

  HeaderText: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 21,
    shadowOpacity: 0
  } as TextStyle,

  SubHeaderText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
    shadowOpacity: 0,
    color: colors.palette.grey909
  } as TextStyle,

  DraggableItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.grey9F2,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black00,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: 16,
    marginBottom: 8
  } as ViewStyle,

  DraggableItemText: {
    fontSize: 14,
    fontWeight: '400',
    alignSelf: 'center'
  } as ViewStyle,

  SortingItemText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle,

  ModalButtonContainer: {
    flexDirection: 'row',
    height: 70,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: colors.palette.greyF2,
    marginTop: 8
  } as ViewStyle,

  ResetButton: {
    flex: 1,
    height: 45,
    marginRight: 16
  },

  ApplyButton: {
    flex: 1,
    height: 45
  } as ViewStyle,

  ResetChangesButtonContainer: {
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  } as ViewStyle,

  ResetFilter: {
    fontSize: 14,
    color: colors.palette.blue04,
    fontFamily: fonts.medium,
    lineHeight: 42
  },

  ApplyChangesButtonContainer: {
    backgroundColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  } as ViewStyle,

  ApplyFilter: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 42
  } as TextStyle,

  ModalButtonInnerContainer: {
    marginHorizontal: 16,
    flexDirection: 'row'
  }
})
