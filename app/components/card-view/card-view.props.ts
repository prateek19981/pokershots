import React from 'react'
import { ViewStyle } from 'react-native'

export interface CardViewProps {
  children: React.ReactNode
  style?: ViewStyle | ViewStyle[]
  disabled?: boolean
  onPress?: (param?) => void
  onLongPress?: (param?) => void
  speed?: number
  shadowRatio?: number
  hideShadow?: boolean
  isShowAnimation?: boolean
  isTouchable?: boolean
  testID?: string
  disableTranslation?: boolean
}
