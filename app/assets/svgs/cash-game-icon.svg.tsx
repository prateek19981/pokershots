import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const CashGameIcon: React.FC<IconProps> = ({ width = 18, height = 11, fill = '#081E69' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 18 11">
    <Path
      fill={fill}
      d="M17.405 0H2.767a.525.525 0 0 0-.526.525v1.767H.596a.525.525 0 0 0-.526.525v7.658c0 .29.235.525.526.525h14.637c.29 0 .526-.235.526-.525V8.708h1.646c.29 0 .525-.235.525-.525V.525A.525.525 0 0 0 17.405 0m-2.697 9.95H1.121V3.342h13.587zm2.171-2.292h-1.12v-4.84a.525.525 0 0 0-.526-.526H3.292V1.051h13.587z"
    ></Path>
    <Path
      fill={fill}
      d="M7.914 4.584a2.064 2.064 0 0 0-2.062 2.062c0 1.137.925 2.062 2.062 2.062a2.064 2.064 0 0 0 2.062-2.062 2.064 2.064 0 0 0-2.062-2.062m0 3.073a1.013 1.013 0 0 1 0-2.022 1.013 1.013 0 0 1 0 2.022M12.763 5.765a.525.525 0 0 0-.526.525V7a.525.525 0 0 0 1.05 0V6.29a.525.525 0 0 0-.525-.525M3.065 5.765a.525.525 0 0 0-.525.525V7a.525.525 0 0 0 1.05 0V6.29a.525.525 0 0 0-.525-.525"
    ></Path>
  </Svg>
)

export default CashGameIcon
