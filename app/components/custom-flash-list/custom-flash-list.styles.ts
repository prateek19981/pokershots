import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  FlashListLoaderView: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  } as ViewStyle,

  FlashListEmptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FlashListFooterView: {
    height: 50
  } as ViewStyle,
  ItemContainer: {
    flexDirection: 'row'
  }
})
