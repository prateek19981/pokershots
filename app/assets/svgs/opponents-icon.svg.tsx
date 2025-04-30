import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const OpponentsIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#081E69' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14 13a.5.5 0 01.5-.5H20a3.5 3.5 0 110 7h-1a.5.5 0 010-1h1a2.5 2.5 0 000-5h-5.5a.5.5 0 01-.5-.5zM8.5 12.5a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zM17.5 9.7a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zM13 16.34H4a2 2 0 000 4h9a2 2 0 100-4zm-9-1a3 3 0 000 6h9a3 3 0 100-6H4z"
      fill={fill}
    />
  </Svg>
)

export default OpponentsIcon
