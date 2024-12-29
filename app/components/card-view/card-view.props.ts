import React from 'react'
import { ViewStyle } from 'react-native'

export interface CardViewProps {
  children: React.ReactNode,
  style?: ViewStyle | ViewStyle[],
  disabled?: boolean,
  onPress?: (param?) => void,
  onLongPress?:(param?) => void,
  speed?: number,
  shadowRatio?: number
  isShowAnimation?: boolean,
  isTouchable?: boolean,
  testID?: string,
  disableTranslation?: boolean
}
