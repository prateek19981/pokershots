import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const BackIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#041B67' }) => (
  <Svg width={width} height={height} viewBox="0 0 16 16" fill="none">
    <Path d="M3.5 5H10.5C12.9853 5 15 7.01472 15 9.5V9.5C15 11.9853 12.9853 14 10.5 14H1" stroke={fill} />
    <Path d="M6 8L3 5.0002L6 2" stroke={fill} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)

export default BackIcon
