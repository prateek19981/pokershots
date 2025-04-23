import * as React from "react"
import Svg, { Path } from "react-native-svg"

function PreflopIcon(props) {
  const {color} = props
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M.5 11.5a6 6 0 016-6h11a6 6 0 010 12h-11a6 6 0 01-6-6zm6-5a5 5 0 000 10h11a5 5 0 000-10h-11z"
        fill={color}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.278 11.502a.5.5 0 01.5-.5h8.555a.5.5 0 110 1h-8.555a.5.5 0 01-.5-.5zM4.167 11.502a.5.5 0 01.5-.5h1.222a.5.5 0 110 1H4.666a.5.5 0 01-.5-.5z"
        fill={color}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.333 9.557a1.944 1.944 0 100 3.889 1.944 1.944 0 000-3.89zM5.39 11.5a2.944 2.944 0 115.889 0 2.944 2.944 0 01-5.89 0z"
        fill={color}
      />
    </Svg>
  )
}

export default PreflopIcon
