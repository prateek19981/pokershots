import React from 'react'
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg'
import {IconProps} from './../../constants/interface.svg'

const HeaderRightIcon: React.FC<IconProps> = ({ width = 18, height = 18, fill = '#0A206B' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 16 16">
    <G id="rightarrow_16" clip-path="url(#clip0_482_17971)">
      <G id="rightarrow_16" clip-path="url(#clip0_482_17971)">
        <Path
          id="Vector" d="M6 4L10 7.99974L6 12" stroke="#212427" stroke-linecap="round" stroke-linejoin="round"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="clip0_482_17971">
        <Rect width="16" height="16" fill="white" transform="translate(0 16) rotate(-90)"/>
      </ClipPath>
    </Defs>
  </Svg>
)

export default HeaderRightIcon
