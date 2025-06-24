import { Device, getIsWeb } from '@poker-shots/utils'
import { colors, fonts } from '@poker-shots/theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  LastItemContainer: {
    marginBottom: 50,
    paddingBottom: 100
  },

  Container: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom || 35,
    paddingHorizontal: 16
  } as ViewStyle,

  HeaderContainer: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    fontFamily: fonts.medium,
    fontWeight: 600,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    marginLeft: getIsWeb() ? -10 : 0,
    marginRight: getIsWeb() ? -10 : 0
  } as ViewStyle,

  HeaderText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    shadowOpacity: 0
  } as TextStyle
})
