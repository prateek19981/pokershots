import React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const ReorderIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = '#041B67' }) => (
  <Svg width={width} height={height} fill="none">
    <Path d="M11 5L8.0002 3L5 5" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M11 11L8.0002 13L5 11" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M2 8H14" stroke={color} strokeLinecap="round" />
  </Svg>
)

export default ReorderIcon