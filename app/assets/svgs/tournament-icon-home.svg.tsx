import React from 'react'
import Svg, { Path, Rect } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const TournamenHomeIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#041B67' }) => (
  <Svg width={width} height={height} fill="none">
    <Path
      d="M6 3.346C6 3.155 6.155 3 6.346 3h7.308c.191 0 .346.155.346.346V8a4 4 0 0 1-8 0V3.346ZM14 4h2.31c.381 0 .69.309.69.69V6a3 3 0 0 1-3 3M6 4H3.69a.69.69 0 0 0-.69.69V6a3 3 0 0 0 3 3"
      stroke={fill}
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M6 3.346C6 3.155 6.155 3 6.346 3h7.308c.191 0 .346.155.346.346V8a4 4 0 0 1-8 0z"
    />
    <Path
      fill="#fff"
      stroke={fill}
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M7 4.23A.23.23 0 0 1 7.23 4h5.54a.23.23 0 0 1 .23.23V7a3 3 0 1 1-6 0z"
    />
    <Path
      stroke={fill}
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M14 4h2.31c.381 0 .69.309.69.69V6a3 3 0 0 1-3 3M6 4H3.69a.69.69 0 0 0-.69.69V6a3 3 0 0 0 3 3"
    />
    <Path fill={fill} d="M9.25 15a.75.75 0 0 0 1.5 0zm0-3v3h1.5v-3z" />
    <Path stroke={fill} strokeLinejoin="round" strokeWidth="1.5" d="M6.724 15.553A1 1 0 0 1 7.618 15h4.764a1 1 0 0 1 .894.553L14 17H6z" />
  </Svg>
)

export default TournamenHomeIcon
