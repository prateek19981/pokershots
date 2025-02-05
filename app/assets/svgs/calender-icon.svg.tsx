import React from 'react'
import Svg, { Path, Rect } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const CalenderIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#041B67' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 16 16">
    <Rect width="12" height="11" x="2" y="3" stroke={fill} rx="2" />
    <Rect width="2.5" height="2.5" x="9.5" y="9.5" stroke={fill} rx="1" />
    <Path stroke={fill} strokeLinecap="round" strokeLinejoin="round" d="M2 6h12M5 4V2M11 4V2" />
  </Svg>
)

export default CalenderIcon
