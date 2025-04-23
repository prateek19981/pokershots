import * as React from "react"
import Svg, { Path } from "react-native-svg"

function StudyZone(props) {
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
        d="M22.478 14.549a1.192 1.192 0 00-.232-2.054v-1.638l-.958.407v1.231a1.192 1.192 0 00-.232 2.054 1.191 1.191 0 00-.486.958v1.196a.479.479 0 00.479.479h1.436a.479.479 0 00.479-.479v-1.197a1.191 1.191 0 00-.486-.957zM18.949 12.016v4.438a2.42 2.42 0 01-.294 1.172 2.336 2.336 0 01-.818.87 11.32 11.32 0 01-5.835 1.625 11.32 11.32 0 01-5.836-1.626 2.336 2.336 0 01-.818-.869 2.42 2.42 0 01-.294-1.172v-4.438"
        stroke={color}
        strokeLinecap="round"
      />
      <Path
        d="M22.157 7.766L12.9 3.85a2.317 2.317 0 00-1.797 0L1.845 7.766a1.382 1.382 0 000 2.547l9.258 3.917a2.316 2.316 0 001.797 0l9.257-3.917a1.383 1.383 0 000-2.547z"
        stroke={color}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default StudyZone
