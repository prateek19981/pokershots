import React from 'react'
import Svg, { Circle, Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const AddHandTagIcon: React.FC<IconProps> = ({ width = 18, height = 18, color = '#041B67', fill = '' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={color} />
    <Path d="M12 7.5V16.5" stroke={color} strokeLinecap="round" />
    <Path d="M7.5 12H16.5" stroke={color} strokeLinecap="round" />
  </Svg>
)

export default AddHandTagIcon
