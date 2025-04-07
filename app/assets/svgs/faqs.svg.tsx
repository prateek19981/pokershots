import React from 'react'
import Svg, { Rect, Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const Faq: React.FC<IconProps> = ({ width = 24, height = 24, color = '#F27618' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 17V16.9929M12 14.8571C12 11.6429 15 12.3571 15 9.85714C15 8.27919 13.6568 7 12 7C10.6567 7 9.51961 7.84083 9.13733 9M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke={color} stroke-linecap="round" stroke-linejoin="round"
    />
  </Svg>
)

export default Faq
