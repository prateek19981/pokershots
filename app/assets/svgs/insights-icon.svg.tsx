import React from 'react'
import {
  Svg,
  Path,
  Defs,
  LinearGradient,
  Stop,
  G,
  Circle
} from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

function InsightsIcon(props) {
  const {color = ''} = props
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Circle cx={4.18487} cy={6.87433} r={1.68487} stroke="#646668" />
      <Path
        d="M13.685 9.562a1.685 1.685 0 11-3.37 0 1.685 1.685 0 013.37 0z"
        stroke={color}
      />
      <Circle cx={19.8165} cy={4.18487} r={1.68487} stroke="#646668" />
      <Path
        d="M6 7l4 2M13.891 8.598l4.244-3.11"
        stroke={color}
        strokeLinecap="round"
      />
      <Path
        d="M6 14H4a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1zM13 14h-2a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1zM20 14h-2a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1z"
        stroke={color}
      />
    </Svg>
  )
}

export default InsightsIcon
