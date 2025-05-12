import * as React from 'react'
import Svg, { Path, Circle } from 'react-native-svg'
import { IconProps } from '../../constants/interface.svg'

const GuideIcon: React.FC<IconProps> = ({ width = 14, height = 14 }) => (
  <Svg width={width} height={height} fill="none">
    <Circle cx={7} cy={7} r={6} stroke="#041B67" />
    <Path d="M5.75 5.25a1.25 1.25 0 1 1 2.147.87C7.512 6.518 7 6.949 7 7.5v.25" stroke="#041B67" strokeLinecap="round" />
    <Path d="M7 9.71V9.7" stroke="#041B67" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)

export default GuideIcon
