import * as React from "react"
import Svg, { Path } from "react-native-svg"

function CancelIcon2(props) {
  return (
    <Svg
      width={12}
      height={12}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path d="M13 3L3 13M3 3l10 10" stroke="#041B67" strokeLinecap="round" />
    </Svg>
  )
}

export default CancelIcon2
