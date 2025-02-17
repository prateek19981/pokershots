import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const ShrinkIcon: React.FC<IconProps> =  ({ width = 16, height = 16, fill = 'none'}) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 16 16"
    fill={fill}
  >
    <Path d="M14 2L9.5 6.5" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M12.5 6.5h-3v-3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M14 14L9.5 9.5" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M12.5 9.5h-3v3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M2 2l4.5 4.5" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M3.5 6.5h3v-3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M2 14l4.5-4.5" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M3.5 9.5h3v3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default ShrinkIcon
