import * as React from 'react'
import Svg, { Circle, Path, Rect } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const HistoryChatQuestion: React.FC<IconProps> = ({ width = 40, height = 40 }) => (
  <Svg width={width} height={height} fill="none">
    <Rect width={width} height={height} rx={8} fill="#F4F6FF" />
    <Circle cx={20} cy={20} r={9} stroke="#041B67" />
    <Path d="M17.75 17.25a2.25 2.25 0 1 1 3.641 1.768C20.741 19.531 20 20.172 20 21v.75" stroke="#041B67" strokeLinecap="round" />
    <Path d="M20 24.265v-.015" stroke="#041B67" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)

export default HistoryChatQuestion
