import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons' // You can use any icon set you prefer
import { colors } from '@poker-shots/theme'

type NoDataComponentProps = {
  message?: string // Optional custom message
};

export const EmptyMessage: React.FC<NoDataComponentProps> = ({ message }) => (
  <View style={styles.container}>
    <MaterialIcons name="info-outline" size={64} color={colors.palette.grayCC} />
    <Text style={styles.text}>{message || 'No data available'}</Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    color: colors.palette.black,
    textAlign: 'center'
  }
})
