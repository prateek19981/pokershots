import React from 'react'
import { View, Text, Platform, StyleSheet } from 'react-native'

export const InsigthScreen = () => (
  <View style={styles.screen}>
    <Text style={styles.text}>Contact Screen</Text>
  </View>
)

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, fontWeight: 'bold', color: 'black' }
})