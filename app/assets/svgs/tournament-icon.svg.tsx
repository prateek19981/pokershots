import React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const TournamentIcon: React.FC<IconProps> = ({ width = 18, height = 14, fill = '#0D236C' }) => (
  <Svg width={width} height={height} fill="none">
    <Path d="M4 1.346C4 1.155 4.155 1 4.346 1h7.308c.191 0 .346.155.346.346V6a4 4 0 1 1-8 0V1.346Z" stroke={fill} stroke-linejoin="round" />
    <Path
      d="m8 6.398 1.091.672c.2.123.445-.06.392-.29l-.29-1.262.966-.85c.176-.155.081-.45-.15-.468l-1.27-.11-.497-1.193a.261.261 0 0 0-.484 0l-.497 1.19-1.27.11c-.231.019-.326.313-.15.468l.965.85-.289 1.263c-.053.23.192.412.392.289L8 6.398Z"
      fill={fill}
    />
    <Path
      d="M12 2h2.31a.69.69 0 0 1 .69.69V4a3 3 0 0 1-3 3M4 2H1.69a.69.69 0 0 0-.69.69V4a3 3 0 0 0 3 3"
      stroke={fill}
      stroke-linejoin="round"
    />
    <Path d="M7.5 13a.5.5 0 0 0 1 0h-1Zm0-3v3h1v-3h-1Z" fill={fill} />
    <Path d="M4.724 13.553A1 1 0 0 1 5.618 13h4.764a1 1 0 0 1 .894.553L12 15H4l.724-1.447Z" stroke={fill} stroke-linejoin="round" />
  </Svg>
)

export default TournamentIcon
