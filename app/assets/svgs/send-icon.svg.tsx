import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from '../../constants/interface.svg'

const SendIcon: React.FC<IconProps> = ({ fill = '#E9E9E9', fillInner = '#A6A7A9' }) => (
  <Svg width={24} height={24} fill="none">
    <Path d="M12 0C5.372 0 0 5.372 0 12c0 6.627 5.372 12 12 12s12-5.373 12-12c0-6.628-5.372-12-12-12Z" fill={fill} />
    <Path d="m6.897 18.381 4.101-6.393-4.101-6.394 13.327 6.394L6.897 18.38Z" fill={fillInner} />
  </Svg>
)

export default SendIcon
