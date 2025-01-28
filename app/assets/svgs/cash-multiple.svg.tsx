import * as React from 'react'
import Svg, { Path, Rect, Circle } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
  color?: string
}
const CashGames: React.FC<IconProps> = ({ width = 18, height = 14, fill = '#4D5052', color }) => (
  <Svg width={width} height={height} fill={color}>
    <Rect x={1} y={1} width={16} height={12} rx={2.5} fill={color} stroke={color} />
    <Path
      d="M5.545 3c0 1.262-1.14 2.286-2.545 2.286v3.428c1.406 0 2.545 1.024 2.545 2.286h6.91c0-1.262 1.14-2.286 2.545-2.286V5.286c-1.406 0-2.546-1.024-2.546-2.286H5.545Z"
      fill="#fff"
      stroke="#fff"
      strokeLinejoin="round"
    />
    <Circle cx={13.75} cy={7} r={1} fill={color} />
    <Circle cx={4.25} cy={7} r={1} fill={color} />
    <Circle cx={9} cy={7} r={2.5} fill={color} stroke={color} />
  </Svg>
)

export default CashGames
