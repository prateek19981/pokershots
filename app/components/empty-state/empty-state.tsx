import React from 'react'
import { View, Text } from 'react-native'
import { getImage } from '@poker-shots/assets'
import { CustomImage } from '../custom-image'
import { styles } from './empty-state.styles'

type NoDataComponentProps = {
  subMessage?: string // Optional sub-message
  message?: string // Optional custom message
  emptyStateIcon?: string // Icon to display in the empty state
}

export const EmptyState: React.FC<NoDataComponentProps> = (props) => {
  const { message, subMessage, emptyStateIcon = '' } = props
  return (
    <View style={styles.container}>
      <CustomImage source={getImage(emptyStateIcon)} style={styles.copyIcon} />
      <Text style={styles.text}>{message || 'No data available'}</Text>
      <Text style={styles.subText}>{subMessage || 'No data available'}</Text>
    </View>
  )
}
