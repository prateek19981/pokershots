import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const FaqIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#081E69' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 20 20">
    <Path
      stroke={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M10 15v-.007m0-2.136c0-3.214 3-2.5 3-5C13 6.28 11.657 5 10 5c-1.343 0-2.48.84-2.863 2M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0"
    ></Path>
  </Svg>
)

export default FaqIcon
