import { StyleSheet } from 'react-native'

import { colors } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    shadowColor: colors.palette.black,
    borderRadius: 6,
    backgroundColor: colors.cardViewBackgroundColor,
  },
  Disabled: {
    borderWidth: 1,
    borderColor: colors.palette.greyE2,
  },
  ContainerWithShadow: {
    borderRadius: 6,
    backgroundColor: colors.cardViewBackgroundColor,

    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 14,
  },
})

// ANIMATION
export const shadow = animatedValue => ({
  shadowColor: colors.palette.shadowColor,
  shadowOpacity: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.34],
  }),
  shadowRadius: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [3.84, 6.27],
  }),
  shadowOffset: {
    width: 0,
    height: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [2, 5],
    }),
  },

  elevation: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [3, 10],
  }),
})
