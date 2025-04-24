import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SearchOpponentsIcon(props) {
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
        d="M11.389 2a8.39 8.39 0 100 16.778 8.39 8.39 0 000-16.778zm-9.39 8.39a9.39 9.39 0 1118.779 0A9.39 9.39 0 012 10.39z"
        fill={color}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.146 21.853l-4.444-4.445.707-.707 4.444 4.445a.5.5 0 11-.707.707z"
        fill={color}
      />
    </Svg>
  )
}

export default SearchOpponentsIcon
