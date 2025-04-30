import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const SearchOpponentsIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#081E69' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.389 2a8.39 8.39 0 100 16.778 8.39 8.39 0 000-16.778zm-9.39 8.39a9.39 9.39 0 1118.779 0A9.39 9.39 0 012 10.39z"
      fill={fill}
    />
    <Path fillRule="evenodd" clipRule="evenodd" d="M22.146 21.853l-4.444-4.445.707-.707 4.444 4.445a.5.5 0 11-.707.707z" fill={fill} />
  </Svg>
)

export default SearchOpponentsIcon
