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
    paddingBottom: Device.horizontalScale(16),
    justifyContent: 'center'
  } as ViewStyle,

  SearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blue18,
    paddingHorizontal: 12,
    height: Device.verticalScale(25),
    borderRadius: 8,
    gap: 15
  } as ViewStyle,

  clearButton: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center'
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
    color: colors.palette.white,
    flex: 1
  } as ViewStyle,

  EmptyContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    position: 'relative'
  } as ViewStyle,

  InnerList: {
    justifyContent: 'center',
    paddingHorizontal: Device.horizontalScale(12)
  } as ViewStyle,

  ContentContainerStyle: {
    paddingTop: 10,
    paddingBottom: Device.getSafeAreaInsets().bottom + 80
  },

  Seperator: {
    height: Device.verticalScale(10)
  } as ViewStyle,

  IconStyle: {
    marginTop: Device.isAndroid ? -4 : 0
  }
})
