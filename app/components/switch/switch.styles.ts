import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 16,
    height: 28,
    width: 5
  } as ViewStyle,

  ToggleText: {
    position: 'absolute',
    left: 0,
    fontSize: 10
  },

  Thumb: {
    height: 24,
    width: 24,
    borderRadius: 27 / 2,
    margin: 2
  } as ViewStyle
})
