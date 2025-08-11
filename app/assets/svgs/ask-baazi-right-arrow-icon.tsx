import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from '../../constants/interface.svg'

const RightArrowIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#208EF7' }) => (
  <Svg width={width} height={height} fill="none">
    <Path stroke={fill} strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
  </Svg>
)
export default RightArrowIcon
