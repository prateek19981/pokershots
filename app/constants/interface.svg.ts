import { CustomImageSource } from '@poker-shots/components'
import { ViewStyle } from 'react-native'
import { SvgProps } from 'react-native-svg'

export interface IconProps {
  width?: number
  height?: number
  fill?: string
  color?: string
  fillOuter?: string
  fillInner?: string
  style?: ViewStyle
  imageSource?: CustomImageSource // Profile image URL or local path
  imageStyle?: ViewStyle // Style for the profile image
}

export interface IconPropsWithSvgProps extends SvgProps {
  width?: number
  height?: number
  fill?: string
}