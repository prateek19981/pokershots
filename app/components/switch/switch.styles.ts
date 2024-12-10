import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 16,
    height: 31,
    width: 51,
  } as ViewStyle,

  ToggleText: {
    position: 'absolute',
    left: 0,
    fontSize: 10
  },

  Thumb: {
    height: 27,
    width: 27,
    borderRadius: 27 / 2,
    margin: 2
  } as ViewStyle,
})
