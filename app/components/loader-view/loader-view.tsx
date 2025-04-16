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

export const LoaderView = ({ color = colors.palette.blue67 }: { color?: string }) => (
  <View style={styles.loaderContainer}>
    <ActivityIndicator size="large" color={color} />
  </View>
)
