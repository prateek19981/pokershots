import React, { ForwardedRef, forwardRef } from 'react'
import { StyleSheet, View, ViewProps } from 'react-native'
import Reanimated, { AnimatedProps } from 'react-native-reanimated'
import { getShadowStyle } from './custom-shadowed-view.styles'

const ReanimatedShadowedView = Reanimated.createAnimatedComponent(View)

const styles = StyleSheet.create({
  Default: getShadowStyle(4)
})

export const CustomShadowedView = forwardRef((props: ViewProps, ref: ForwardedRef<any>) => {
  const { style, ...rest } = props
  return (<View ref={ref as any} style={[styles.Default, style]} {...rest} />)
})

export const CustomReanimatedShadowedView = forwardRef((props: AnimatedProps<ViewProps>, ref: ForwardedRef<any>) => {
  const { style, ...rest } = props
  return (<ReanimatedShadowedView ref={ref as any} style={[styles.Default, style]} {...rest} />)
})
