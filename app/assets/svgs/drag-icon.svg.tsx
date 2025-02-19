import React from 'react'
import Svg, { Rect, Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const DragIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#F2F2F2', stroke = '#A6A7A9' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Rect width="24" height="24" rx="12" fill={fill} />
    <Path d="M15 8L12.0002 6L9 8" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M15 16L12.0002 18L9 16" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M6 12H18" stroke={stroke} strokeLinecap="round" />
  </Svg>
)

export default DragIcon