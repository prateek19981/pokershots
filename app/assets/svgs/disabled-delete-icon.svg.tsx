import React from 'react'
import Svg, { Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const DisabledDeleteIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#E9E9E9' }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
  >
    <rect width={24} height={24} fill="white" fillOpacity={0.16} />
    <Path
      d="M9 17V10"
      stroke={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 17V10"
      stroke={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15 17V10"
      stroke="#E9E9E9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5 7L5.86732 19.1425C5.94208 20.1891 6.81296 21 7.86224 21H16.1378C17.187 21 18.0579 20.1891 18.1327 19.1425L19 7"
      stroke="#E9E9E9"
    />
    <Path
      d="M4.72361 5.55279C4.893 5.214 5.23926 5 5.61803 5H18.382C18.7607 5 19.107 5.214 19.2764 5.55279L20 7H4L4.72361 5.55279Z"
      stroke="#E9E9E9"
      strokeLinejoin="round"
    />
    <Path
      d="M15 5V5C15 3.89543 14.1046 3 13 3H11C9.89543 3 9 3.89543 9 5V5"
      stroke="#E9E9E9"
    />
  </Svg>
)
export default DisabledDeleteIcon
