import React from 'react'
import Svg, { Path } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const DisabledEditIcon: React.FC<IconProps> = ({ width = 24, height = 24, fill = '#E9E9E9' }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
  >
    <g clipPath="url(#clip0_430_34617)">
      <Path
        d="M14 4H10C7.17157 4 5.75736 4 4.87868 4.87868C4 5.75736 4 7.17157 4 10V14C4 16.8284 4 18.2426 4.87868 19.1213C5.75736 20 7.17157 20 10 20H14C16.8284 20 18.2426 20 19.1213 19.1213C20 18.2426 20 16.8284 20 14V10"
        stroke={fill}
        strokeLinecap="round"
      />
      <Path
        d="M16.786 4.41421C17.567 3.63316 18.8334 3.63316 19.6144 4.41421V4.41421C20.3955 5.19526 20.3955 6.46159 19.6144 7.24264L11.5936 15.2635C11.0155 15.8415 10.7265 16.1305 10.359 16.2828C9.99142 16.435 9.58267 16.435 8.76517 16.435H7.59359L7.59359 15.2635C7.59359 14.446 7.59359 14.0372 7.74583 13.6697C7.89808 13.3021 8.18711 13.0131 8.76517 12.435L16.786 4.41421Z"
        stroke={fill}
        strokeLinejoin="round"
      />
      <Path
        d="M16.0791 5.12109L18.9075 7.94952"
        stroke={fill}
        strokeLinecap="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_430_34617">
        <rect width={24} height={24} fill="white" />
      </clipPath>
    </defs>
  </Svg>
)
export default DisabledEditIcon
