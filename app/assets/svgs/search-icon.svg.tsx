import React from 'react'
import Svg, { Circle, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const SearchIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#D3D3D4' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 16 16">
    <Circle cx="7.5" cy="7.5" r="5.5" stroke={fill} strokeLinejoin="round"></Circle>
    <Path fill={fill} d="M13.646 14.354a.5.5 0 0 0 .707-.708zm-2.5-2.5 2.5 2.5.707-.708-2.5-2.5z"></Path>
  </Svg>
)

export default SearchIcon
