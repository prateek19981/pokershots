import React, { FC, useRef, memo } from 'react'
import { Text, View } from 'react-native'

import { useNavigation } from '@react-navigation/core'

import { styles } from './network-error.styles.tsx'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity/custom-touchable-opacity.tsx'

export interface NetworkErrorProps {
  onRetry: () => void
}

export const NetworkError: FC<NetworkErrorProps> = memo(({ onRetry }) => {
  const navigation = useNavigation()

  return (
    <View style={styles.Container}>
      <View style={styles.IconContainer}>
        <Icon name="table-disconnected-state" size={34} color={colors.palette.white} />
      </View>
      <Text style={styles.ConnectionTitle}>No Internet Connection</Text>
      <Text style={styles.ConnectionDescription}>Please try again in some time.</Text>
      <CustomTouchableOpacity onPress={onRetry} style={styles.Button}>
        <Text style={styles.ButtonText}>Retry</Text>
      </CustomTouchableOpacity>
    </View>
  )
})
