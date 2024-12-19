import { Text } from 'react-native'
import React, {JSX} from 'react'
import { StyleSheet } from 'react-native'
import Reanimated from 'react-native-reanimated'

const styles = StyleSheet.create({
  Default: {
    fontWeight: '400'
  }
})

export const CustomFastText = (props): JSX.Element => {
  const { style, allowFontScaling = false, ...rest } = props
  return <Text style={[styles.Default, style]}  allowFontScaling={allowFontScaling} {...rest} />
}

export const CustomReanimatedFastText = (props): JSX.Element => {
  const { style, allowFontScaling = false, ...rest } = props
  return <Reanimated.Text style={[styles.Default, style]} allowFontScaling={allowFontScaling} {...rest} />
}
