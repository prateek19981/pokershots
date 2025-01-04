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
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    shadowOpacity: 0
  } as TextStyle,

  SortingParentContainer: {} as ViewStyle,

  SortingItemContiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16
  } as ViewStyle,

  SortingItemLineBreak: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.grey158
  } as ViewStyle,

  SortingItemText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle
})
