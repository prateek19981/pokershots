import React from 'react'
import { ViewStyle } from 'react-native'
import Svg, { G, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
  style?: ViewStyle
}
const CustomIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#000', style }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" style={style}>
    <G transform="scale(0.6) translate(0 -45)">
      <Path
        d="M14.7,16.191,22.265,8.63a1.429,1.429,0,1,0-2.024-2.018l-8.574,8.568a1.426,1.426,0,0,0-.042,1.971l8.609,8.627a1.429,1.429,0,0,0,2.024-2.018Z"
        transform="translate(0.749 48.806)"
        fill={fill}
      />
    </G>
  </Svg>
)

export default CustomIcon
