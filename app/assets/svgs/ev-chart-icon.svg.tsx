import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const EVChartIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#081E69' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <G clipPath="url(#clip0_2681_4125)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3 2.5a.5.5 0 01.5.5v14.8c0 .568 0 .965.026 1.273.024.302.07.476.137.608a1.5 1.5 0 00.656.655c.132.068.306.114.608.138.309.026.705.026 1.273.026H21a.5.5 0 010 1H6.179c-.542 0-.98 0-1.333-.029-.365-.03-.685-.093-.98-.244a2.5 2.5 0 01-1.094-1.092c-.15-.296-.213-.616-.243-.98C2.5 18.8 2.5 18.362 2.5 17.82V3a.5.5 0 01.5-.5zm18.32 4.116a.5.5 0 01.064.704l-5 6a.5.5 0 01-.738.034L12.034 9.74l-4.65 5.58a.5.5 0 01-.768-.641l5-6a.5.5 0 01.738-.034l3.612 3.613 4.65-5.58a.5.5 0 01.704-.063z"
        fill={fill}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_2681_4125">
        <Path fill={fill} d="M0 0H24V24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default EVChartIcon
