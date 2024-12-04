import { ViewStyle } from 'react-native'

export interface LoadProgressProps {
  visible?: boolean
  absoluteCenter?: boolean
  containerStyle?: ViewStyle | ViewStyle[]
  message?: string
  disableDark?: boolean
}
