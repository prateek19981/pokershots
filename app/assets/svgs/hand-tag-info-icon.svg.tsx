import React from 'react'
import Svg, { Rect, Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const HandTagInfoIcon: React.FC<IconProps> = ({ width = 72, height = 72, color = '#F27618' }) => (
  <Svg width={width} height={height} viewBox="0 0 72 72" fill="none">
    <Rect width="72" height="72" rx="7.2" fill={color} fillOpacity="0.08" />
    <Path
      d="M35.1 14.3999C23.22 14.3999 13.5 24.1199 13.5 35.9999C13.5 47.8799 23.22 57.5999 35.1 57.5999C46.98 57.5999 56.7 47.8799 56.7 35.9999C56.7 24.1199 46.98 14.3999 35.1 14.3999ZM33.4029 23.657H36.7971V40.6285H33.4029V23.657ZM35.1 49.8856C33.8657 49.8856 32.7857 48.8056 32.7857 47.5713C32.7857 46.337 33.8657 45.257 35.1 45.257C36.3343 45.257 37.4143 46.337 37.4143 47.5713C37.4143 48.8056 36.3343 49.8856 35.1 49.8856Z"
      fill={color}
    />
  </Svg>
)

export default HandTagInfoIcon
