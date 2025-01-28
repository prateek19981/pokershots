import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}
const PreflopIcon: React.FC<IconProps> = ({ width = 18, height = 9, fill = '#081E69' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 18 9">
    <Path
      fill={fill}
      d="M13.96 0H4.04C1.812 0 0 2.019 0 4.5S1.812 9 4.04 9h9.92C16.188 9 18 6.981 18 4.5S16.188 0 13.96 0m0 7.825H4.04c-1.646 0-2.985-1.492-2.985-3.325S2.394 1.175 4.04 1.175h9.92c1.646 0 2.985 1.492 2.985 3.325s-1.339 3.325-2.985 3.325"
    ></Path>
    <Path
      fill={fill}
      d="M15.54 3.826H6.598a1.93 1.93 0 0 0-1.856-1.402c-.882 0-1.626.594-1.857 1.402h-.425a.527.527 0 0 0 0 1.055h.425c.23.809.975 1.403 1.857 1.403.881 0 1.626-.594 1.856-1.403h8.94a.527.527 0 0 0 0-1.055M4.742 5.23a.877.877 0 0 1 0-1.751.877.877 0 0 1 0 1.75"
    ></Path>
  </Svg>
)

export default PreflopIcon
