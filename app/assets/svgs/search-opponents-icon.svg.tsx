import React from 'react'
import Svg, { Circle, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const SearchOpponentsIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#041B67' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 20 20">
    <Circle cx="9.167" cy="9.167" r="6.667" stroke={fill} strokeLinejoin="round" strokeWidth="1.5"></Circle>
    <Path fill={fill} d="M16.97 18.03a.75.75 0 0 0 1.06-1.06zm-3.334-3.333 3.333 3.334 1.06-1.061-3.332-3.333z"></Path>
  </Svg>
)

export default SearchOpponentsIcon
