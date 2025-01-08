import React from 'react'
import Svg, { Path } from 'react-native-svg'

const BackIcon = () => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
    <Path
      d="M3.5 5H10.5C12.9853 5 15 7.01472 15 9.5V9.5C15 11.9853 12.9853 14 10.5 14H1"
      stroke="#041B67"
    />
    <Path
      d="M6 8L3 5.0002L6 2"
      stroke="#041B67"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default BackIcon