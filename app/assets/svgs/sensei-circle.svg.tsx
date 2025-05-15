import * as React from 'react'
import Svg, { G, Circle, ForeignObject, Path, Defs, ClipPath, LinearGradient, Stop, RadialGradient } from 'react-native-svg'

function SenseiCircle(props) {
  return (
    <Svg width={216} height={215} viewBox="0 0 216 215" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <G clipPath="url(#clip0_14245_31367)">
        <G opacity={0.6} fill="#D9D9D9">
          <Circle opacity={0.04} cx={107.635} cy={107.635} r={107.635} />
          <Circle opacity={0.08} cx={108} cy={108} r={86} />
          <Circle opacity={0.1} cx={107.633} cy={107.635} r={67.0512} />
        </G>
        <Circle cx={108} cy={108} r={48} fill="url(#paint0_linear_14245_31367)" stroke="url(#paint1_linear_14245_31367)" />
        <ForeignObject x={0} y={0} width={0} height={0} />
        <Path
          data-figma-bg-blur-radius={440}
          d="M64 108c0-24.3 19.7-44 44-44 24.301 0 44 19.7 44 44 0 24.301-19.699 44-44 44-24.3 0-44-19.699-44-44z"
          fill="url(#paint2_radial_14245_31367)"
        />
      </G>
      <Defs>
        <ClipPath id="bgblur_1_14245_31367_clip_path">
          <Path d="M64 108c0-24.3 19.7-44 44-44 24.301 0 44 19.7 44 44 0 24.301-19.699 44-44 44-24.3 0-44-19.699-44-44z" />
        </ClipPath>
        <LinearGradient id="paint0_linear_14245_31367" x1={60} y1={60} x2={156} y2={156} gradientUnits="userSpaceOnUse">
          <Stop stopColor="#70CEF6" stopOpacity={0.24} />
          <Stop offset={0.245855} stopColor="#A3E0FA" stopOpacity={0.06} />
          <Stop offset={0.503165} stopColor="#D9F4FF" stopOpacity={0} />
          <Stop offset={0.750598} stopColor="#A4E1FB" stopOpacity={0.06} />
          <Stop offset={1} stopColor="#70CEF6" stopOpacity={0.24} />
        </LinearGradient>
        <LinearGradient id="paint1_linear_14245_31367" x1={60} y1={60} x2={156} y2={156} gradientUnits="userSpaceOnUse">
          <Stop stopColor="#fff" />
          <Stop offset={0.252526} stopColor="#fff" stopOpacity={0.12} />
          <Stop offset={0.499338} stopColor="#fff" stopOpacity={0} />
          <Stop offset={0.746151} stopColor="#fff" stopOpacity={0.12} />
          <Stop offset={1} stopColor="#fff" />
        </LinearGradient>
        <RadialGradient
          id="paint2_radial_14245_31367"
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="rotate(90 0 108) scale(50.5)"
        >
          <Stop stopColor="#fff" stopOpacity={0.24} />
          <Stop offset={0.891075} stopColor="#4665D1" />
        </RadialGradient>
        <ClipPath id="clip0_14245_31367">
          <Path fill="#fff" d="M0 0H216V215H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default SenseiCircle
