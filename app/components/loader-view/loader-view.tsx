import { colors } from '@poker-shots/theme'
import React from 'react'
import { StyleSheet, View, ActivityIndicator } from 'react-native'

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

interface LoaderViewProps {
  color?: string
  size?: string
}

export const LoaderView = (props: LoaderViewProps) => {
  const { color, size = 'large' } = props
  return (
    <View style={styles.loaderContainer}>
      <ActivityIndicator size={size} color={color} />
    </View>
  )
}
