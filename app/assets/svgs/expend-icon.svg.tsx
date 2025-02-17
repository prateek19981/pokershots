import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const ExpandIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = 'none'}) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 16 16"
    fill={fill}
  >
    <Path d="M9.5 6.5L14 2" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M11 2h3v3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M9.5 9.5L14 14" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M11 14h3v-3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M6.5 6.5L2 2" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M5 2H2v3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M6.5 9.5L2 14" stroke="#646668" strokeLinecap="round" />
    <Path
      d="M5 14H2v-3"
      stroke="#646668"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default ExpandIcon
