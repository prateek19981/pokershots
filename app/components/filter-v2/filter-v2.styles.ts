import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    width: '100%'
  } as ViewStyle,

  ScrollContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingLeft: 8,
    paddingRight: 8
  } as ViewStyle,
  DropDownContainer: {
    paddingLeft: 16
  }
})
