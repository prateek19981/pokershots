import { colors } from '@poker-shots/theme'
import React from 'react'
import { StyleSheet, View, ActivityIndicator } from 'react-native'

export const LoaderView: React.FC = () => (
  <View style={styles.loaderContainer}>
    <ActivityIndicator size="large" color={colors.palette.blue67} />
  </View>
)

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
