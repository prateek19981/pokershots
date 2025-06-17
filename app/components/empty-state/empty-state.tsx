import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../custom-image'

type NoDataComponentProps = {
  subMessage?: string // Optional sub-message
  message?: string // Optional custom message
  emptyStateIcon?: string // Icon to display in the empty state
}

export const EmptyState: React.FC<NoDataComponentProps> = ({ message, subMessage, emptyStateIcon = '' }) => (
  <View style={styles.container}>
    <CustomImage source={getImage(emptyStateIcon)} style={styles.copyIcon} />
    <Text style={styles.text}>{message || 'No data available'}</Text>
    <Text style={styles.subText}>{subMessage || 'No data available'}</Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    height: 409
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: colors.palette.black212,
    textAlign: 'center',
    lineHeight: 24
  },

  copyIcon: {
    width: 172,
    height: 172,
    color: colors.palette.gre7A7
  },
  subText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.grey5B5B,
    textAlign: 'center',
    paddingHorizontal: 16
  }
})
