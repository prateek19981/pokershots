import { Insets, StyleProp, ViewStyle } from 'react-native'

export interface IconHeaderProps {
  icon: string
  style?: StyleProp<ViewStyle>
  disabled?: boolean
  onPress?(): void
  color?: string
  size?: number
  hitSlop?: Insets | undefined
  testID?: string
}
