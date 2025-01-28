import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}
const EvChartIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#0A206B' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 16 16">
    <Path
      stroke={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      d="M14 14H4.133c-.746 0-1.12 0-1.405-.145a1.33 1.33 0 0 1-.583-.583C2 12.987 2 12.613 2 11.867V2m2.667 8L8 6l2.667 2.667 3.333-4"
    ></Path>
  </Svg>
)

export default EvChartIcon
