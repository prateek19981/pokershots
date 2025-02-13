import React from 'react'
import {
  Svg,
  Path,
  Defs,
  LinearGradient,
  Stop,
  G
} from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const FirstRankIcon: React.FC<IconProps> = (props) => (
  <Svg width={32} height={36} fill="none" {...props}>
    <Path d="m30 9-4-4v4h4Z" fill="#281F02" />
    <G>
      <Path d="M26 5v14.086l-10 6.882-10-6.882V5h20Z" fill="#2B2102" />
      <Path
        d="m7.383 20.577-.216-.15V6.222h17.667v14.207l-.217.149-8.333 5.737-.284.196-.283-.196-8.334-5.737ZM16 27.36l9.5-6.538V5.5h-19v15.323l9.5 6.538Z"
        fill="#5B4500"
        stroke="url(#b)"
      />
      <Path
        d="m8.501 19.781 7.5 5.162 7.5-5.162v-.796l-7.5 5.162-7.5-5.162v.796Z"
        fill="url(#c)"
      />
      <Path
        d="M17.76 9.924V18h-1.512v-6.528l-1.8 1.092-.672-1.032 2.628-1.608h1.356Z"
        fill="#fff"
      />
    </G>
    <Defs>
      <LinearGradient
        id="b"
        x1={9.947}
        y1={7.718}
        x2={10.935}
        y2={26.634}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5A3A00" />
        <Stop offset={0.213} stopColor="#966600" />
        <Stop offset={0.471} stopColor="#FFD600" />
        <Stop offset={1} stopColor="#5A3A00" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={11.461}
        y1={19.69}
        x2={11.55}
        y2={24.609}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5A3A00" />
        <Stop offset={0.213} stopColor="#966600" />
        <Stop offset={0.471} stopColor="#FFD600" />
        <Stop offset={1} stopColor="#5A3A00" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default FirstRankIcon
