import React from 'react'
import Svg, { Circle, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const AddHandTagIcon: React.FC<IconProps> = ({ width = 18, height = 18, fill = '' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke="#041B67" />
    <Path d="M12 7.5V16.5" stroke="#041B67" strokeLinecap="round" />
    <Path d="M7.5 12H16.5" stroke="#041B67" strokeLinecap="round" />
  </Svg>
)

export default AddHandTagIcon
