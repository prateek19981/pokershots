import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function EVChartIcon(props) {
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
      <G clipPath="url(#clip0_2681_4125)">
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3 2.5a.5.5 0 01.5.5v14.8c0 .568 0 .965.026 1.273.024.302.07.476.137.608a1.5 1.5 0 00.656.655c.132.068.306.114.608.138.309.026.705.026 1.273.026H21a.5.5 0 010 1H6.179c-.542 0-.98 0-1.333-.029-.365-.03-.685-.093-.98-.244a2.5 2.5 0 01-1.094-1.092c-.15-.296-.213-.616-.243-.98C2.5 18.8 2.5 18.362 2.5 17.82V3a.5.5 0 01.5-.5zm18.32 4.116a.5.5 0 01.064.704l-5 6a.5.5 0 01-.738.034L12.034 9.74l-4.65 5.58a.5.5 0 01-.768-.641l5-6a.5.5 0 01.738-.034l3.612 3.613 4.65-5.58a.5.5 0 01.704-.063z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_2681_4125">
          <Path fill={color} d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default EVChartIcon
