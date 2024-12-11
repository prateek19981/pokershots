import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  SearchContainer: {
    backgroundColor: colors.headerColor,
    height: Device.verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Device.horizontalScale(10),
    paddingHorizontal: Device.horizontalScale(20)
  } as ViewStyle,

  SearchBox: {
    backgroundColor: colors.palette.blue18,
    width: '100%',
    height: '100%',
    borderRadius: 8,
    paddingHorizontal: Device.horizontalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  } as ViewStyle,

  SearchPlaceholder: {
    color: colors.palette.white
  } as TextStyle,

  Footer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -Device.horizontalScale(20)
  },

  SearchInput: {
    width: '90%',
    height: '100%',
    color: colors.palette.white
  } as ViewStyle,

  EmptyContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -Device.horizontalScale(35)
  } as ViewStyle,

  ListContainer: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
    paddingHorizontal: Device.horizontalScale(20),
    paddingBottom: Device.verticalScale(120)
  } as ViewStyle,

  InnerList: {
    justifyContent: 'center',
    marginTop: Device.verticalScale(10)
  } as ViewStyle,

  Seperator: {
    height: Device.verticalScale(10)
  } as ViewStyle
})