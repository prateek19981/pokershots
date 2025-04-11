import * as React from 'react'
import Svg, { Path } from 'react-native-svg'

function StudyZone(props) {
  const {color = '#646668'} = props
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        d="M21.05 14.188a1.029 1.029 0 00-.201-1.774V11l-.827.351v1.063a1.028 1.028 0 00-.2 1.774 1.027 1.027 0 00-.42.827v1.033a.413.413 0 00.413.414h1.24a.414.414 0 00.414-.414v-1.033a1.03 1.03 0 00-.42-.827zM18.001 12v3.834a2.09 2.09 0 01-.253 1.012 2.017 2.017 0 01-.707.75A9.776 9.776 0 0112.001 19a9.776 9.776 0 01-5.04-1.404 2.017 2.017 0 01-.706-.75 2.09 2.09 0 01-.253-1.012V12"
        stroke={color}
        strokeLinecap="round"
      />
      <Path
        d="M20.773 8.33l-7.995-3.382a2.002 2.002 0 00-1.553 0L3.23 8.33a1.194 1.194 0 000 2.199l7.995 3.383a2 2 0 001.553 0l7.995-3.383a1.194 1.194 0 000-2.2z"
        stroke={color}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default StudyZone
