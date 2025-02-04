import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const GlossaryIcon: React.FC<IconProps> = ({ width = 18, height = 19, fill = '#081E69' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 18 19">
    <Path fill={fill} d="M12.263 3.773H2.83v1.415h9.433zM12.263 6.604H2.83v1.415h9.433z"></Path>
    <Path
      fill={fill}
      d="m16.687 4.15-1.594 1.594V0H0v18.867h15.093V7.745l2.595-2.594zm-3.009 3.01-2.274 2.273H2.83v1.415h7.16l-2.963 2.963-.179 1.18 1.18-.18 5.65-5.65v8.29H1.415V1.416h12.263z"
    ></Path>
  </Svg>
)

export default GlossaryIcon
