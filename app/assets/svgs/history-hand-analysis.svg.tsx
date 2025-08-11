import React from 'react'
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg'
import { IconProps } from './../../constants/interface.svg'

const HistoryHandAnalysis: React.FC<IconProps> = ({ width = 40, height = 40 }) => (
  <Svg width={width} height={height} fill="none">
    <Rect width={width} height={height} rx="8" fill="#F4F6FF" fill-opacity=".08" />
    <G clip-path="url(#a)">
      <Path
        d="m11.332 20.803-.407.27a8 8 0 0 0 15.528-1.712l-1.125.674a7 7 0 0 1-13.538.461l-.458.307-.745-1.118.745 1.118Zm-.164-3.496.5-.335a7 7 0 0 1 13.566-.378l.886-.532a8.002 8.002 0 0 0-15.583 1.665l.631-.42Z"
        fill="#041B67"
      />
      <Path d="M29.354 28.646a.5.5 0 1 1-.707.707l.707-.707ZM24 24l.354-.354 5 5L29 29l-.353.354-5-5L24 24Z" fill="#041B67" />
      <Circle cx="16" cy="16" r="1.5" stroke="#041B67" />
      <Circle cx="20" cy="21" r="1.5" stroke="#041B67" />
      <Path d="m9 20.5 5.5-3.498m4.419 2.574-1.837-2.153m4.418 3.075 7-3.998" stroke="#041B67" stroke-linecap="round" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" transform="translate(8 8)" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default HistoryHandAnalysis
