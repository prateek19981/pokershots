import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function CancelIcon(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect width={24} height={24} rx={12} fill="#A6A7A9" />
      <Path d="M17 7L7 17M7 7l10 10" stroke="#fff" strokeLinecap="round" />
    </Svg>
  )
}

export default CancelIcon
