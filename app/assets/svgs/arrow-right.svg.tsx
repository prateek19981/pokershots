import React from 'react'
import Svg, { Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const ArrowRight: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#041B67' }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
  >
    <Path
      d="M19 12H5"
      stroke={fill}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 5L5 12L12 19"
      stroke={fill}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default ArrowRight
