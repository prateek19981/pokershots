import React from 'react'
import { useSafeAreaInsets, SafeAreaView, initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import { CustomSafeAreaViewProps } from './custom-safe-area-view.props'

export const CustomSafeAreaView = (props: CustomSafeAreaViewProps) => {
  return (<SafeAreaView {...props}>
    {props.children}
  </SafeAreaView>)
}

export const CustomSafeAreaAssets = {
  useSafeAreaInsets,
  initialWindowMetrics,
  SafeAreaProvider
}
