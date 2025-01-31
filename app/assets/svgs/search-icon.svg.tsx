import React from 'react'
import Svg, { Circle, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const SearchIcon: React.FC<IconProps> = ({ width = 18, height = 11, fill = '#081E69' }) => (
  <Svg width="16" height="16" fill="none" viewBox="0 0 16 16">
    <Circle cx="7.5" cy="7.5" r="5.5" stroke="#D3D3D4" strokeLinejoin="round"></Circle>
    <Path fill="#D3D3D4" d="M13.646 14.354a.5.5 0 0 0 .707-.708zm-2.5-2.5 2.5 2.5.707-.708-2.5-2.5z"></Path>
  </Svg>
)

export default SearchIcon
