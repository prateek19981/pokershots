import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const AnalyseTaggedHandIcon: React.FC<IconProps> = ({ width = 20, height = 20, fill = '#081E69' }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill={fill}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.621 2.5a1 1 0 00-.707.293l-9.97 9.97a1 1 0 00.019 1.434l7.297 6.913a1 1 0 001.41-.034l9.553-9.987a1 1 0 00.277-.69V3.5a1 1 0 00-1-1h-6.879zm-1.414-.414a2 2 0 011.414-.586H20.5a2 2 0 012 2v6.898a2 2 0 01-.555 1.383l-9.552 9.986a2 2 0 01-2.82.07l-7.298-6.914a2 2 0 01-.039-2.866l9.971-9.971z"
      fill={fill}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.389 5.4a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zm-1.9 1.1a1.9 1.9 0 113.8 0 1.9 1.9 0 01-3.8 0z"
      fill={fill}
    />
  </Svg>
)

export default AnalyseTaggedHandIcon
