import * as React from "react"
import Svg, { Path } from "react-native-svg"

function RankConstant(props) {
  const { color= ''} = props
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
        d="M15.33 7.275a1.38 1.38 0 012.34 0l4.26 6.815a1.38 1.38 0 01-1.17 2.112h-8.52a1.38 1.38 0 01-1.17-2.112l4.26-6.815zM6.33 15.53c.54.864 1.8.864 2.34 0l4.26-6.815a1.38 1.38 0 00-1.17-2.113H3.24a1.38 1.38 0 00-1.17 2.113l4.26 6.814z"
        fill="#FBA928"
      />
    </Svg>
  )
}

export default RankConstant
