import * as React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const HandsPlayed: React.FC<IconProps> = ({ width = 34, height = 22, fill = '#4D5052' }) => (
  <Svg width={width} height={height} fill="none">
    <Path d="M1 21c5-3.5 3.5-12.432 9.075-12.432C20.528 8.568 22.015 11.27 33 1" stroke={fill} />
  </Svg>
)

export default HandsPlayed
