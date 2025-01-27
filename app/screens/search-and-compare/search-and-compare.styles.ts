import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  SearchContainer: {
    backgroundColor: colors.headerColor,
    paddingHorizontal: Device.horizontalScale(16),
    paddingTop: Device.horizontalScale(6),
    paddingBottom: Device.horizontalScale(16)
  } as ViewStyle,

  SearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blue18,
    paddingHorizontal: Device.horizontalScale(10),
    paddingVertical: Device.verticalScale(6),
    borderRadius: 8,
    gap: 15
  } as ViewStyle,

  SearchPlaceholder: {
    color: colors.palette.white
  } as TextStyle,

  Footer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  SearchInput: {
    fontSize: 14,
    color: colors.palette.white
  } as ViewStyle,

  EmptyContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
    // marginLeft: -Device.horizontalScale(35)
  } as ViewStyle,

  ListContainer: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
    paddingBottom: Device.verticalScale(120)
  } as ViewStyle,

  InnerList: {
    justifyContent: 'center',
    paddingHorizontal: Device.horizontalScale(12),
    marginTop: Device.verticalScale(10)
  } as ViewStyle,

  Seperator: {
    height: Device.verticalScale(10)
  } as ViewStyle
})