import React from 'react'
import { View, Text } from 'react-native'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../custom-image'
import { styles } from './empty-state.styles'

type NoDataComponentProps = {
  subMessage?: string // Optional sub-message
  message?: string // Optional custom message
  emptyStateIcon?: string // Icon to display in the empty state
  shouldCenterAligned?: boolean
}

export const EmptyState: React.FC<NoDataComponentProps> = (props) => {
  const { message, subMessage, emptyStateIcon = '', shouldCenterAligned = false } = props
  return (
    <View style={[styles.container, shouldCenterAligned && { marginBottom: 150 }]}>
      <CustomImage source={getImage(emptyStateIcon)} style={styles.copyIcon} />
      <Text style={styles.text}>{message || 'No data available'}</Text>
      <Text style={styles.subText}>{subMessage || 'No data available'}</Text>
    </View>
  )
}
