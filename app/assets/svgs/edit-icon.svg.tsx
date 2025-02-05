import * as React from 'react'
import Svg, { Path, G, Defs, ClipPath } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
  color?: string
}
const EditIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#4D5052', color }) => (
  <Svg width={width} height={height} fill="none">
    <G clip-path="url(#a)" stroke="#fff" stroke-width=".667">
      <Path
        d="M9.333 2.666H6.667c-1.886 0-2.829 0-3.415.586-.585.586-.585 1.528-.585 3.414v2.667c0 1.885 0 2.828.585 3.414.586.586 1.529.586 3.415.586h2.666c1.886 0 2.829 0 3.414-.586.586-.586.586-1.529.586-3.414V6.666"
        stroke-linecap="round"
      />
      <Path
        d="M11.19 2.943a1.333 1.333 0 1 1 1.886 1.886L7.73 10.175c-.385.385-.578.578-.823.68-.245.1-.518.1-1.063.1h-.78v-.78c0-.545 0-.818.1-1.063.102-.245.295-.438.68-.823l5.348-5.347Z"
        stroke-linejoin="round"
      />
      <Path d="M10.72 3.414 12.604 5.3" stroke-linecap="round" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h16v16H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default EditIcon
