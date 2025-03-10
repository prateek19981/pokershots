import { CSSProperties } from 'react'

import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    height: '100vh'
  } as ViewStyle,

  SearchContainer: {
    backgroundColor: colors.headerColor,
    height: 60,
    width: Device.horizontalScale(168),
    paddingHorizontal: Device.horizontalScale(8),
    paddingVertical: Device.verticalScale(4),
    justifyContent: 'center'
  } as ViewStyle,

  SearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blue18,
    paddingHorizontal: Device.horizontalScale(8),
    height: '100%',
    borderRadius: 8,
    width: '100%',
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
    color: colors.palette.white,
    width: '100%',
    height: '100%'
  } as ViewStyle,

  EmptyContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ListContainer: {
    flexGrow: 1,
    backgroundColor: '#FFF',
    height: 'calc(100vh - 60px)',
    overflowY: 'auto'
  } as ViewStyle,

  InnerList: {
    justifyContent: 'center',
    paddingHorizontal: Device.horizontalScale(12),
    flex: 1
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

export const webStyles: Record<string, CSSProperties> = {
  Container: {
    flex: 1,
    height: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },

  ListContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    height: 'calc(100vh - 60px)',
    overflowY: 'auto',
    WebkitOverflowScrolling: 'touch',
    display: 'flex',
    flexDirection: 'column'
  },

  ScrollView: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  }
}

export const flashListStyles: Record<string, ViewStyle> = {
  InnerList: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: Device.horizontalScale(12),
    paddingRight: Device.horizontalScale(12)
  }
}