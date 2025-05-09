import React from 'react'
import Svg, { Rect, Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const GlossaryIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#081E69' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Rect x="5.6" y="3.6" width="12.8" height="16.8" rx="1.4" stroke={fill} strokeWidth="1.2" />
    <Path d="M8 7H16" stroke={fill} strokeWidth="1.2" strokeLinecap="round" />
    <Path d="M8 9.5H16" stroke={fill} strokeWidth="1.2" strokeLinecap="round" />
    <Path d="M8 12H16" stroke={fill} strokeWidth="1.2" strokeLinecap="round" />
    <Path
      d="M20.9492 7.15034C20.9881 7.1893 20.9886 7.25283 20.9498 7.2919L13.1323 15.1094L12.9507 15.1488L12.9908 14.9679L20.8083 7.15034C20.8473 7.11166 20.9102 7.11166 20.9492 7.15034Z"
      fill="black"
      stroke={fill}
    />
  </Svg>
)

export default GlossaryIcon
