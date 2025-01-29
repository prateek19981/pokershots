import React from 'react'
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const AnalyseTaggedHandIcon: React.FC<IconProps> = ({ width = 18, height = 18, fill = '#0A206B' }) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 18 18">
    <G clipPath="url(#clip0_5777_67282)">
      <Path
        fill={fill}
        d="M18 7.317V1.369A1.37 1.37 0 0 0 16.63 0H10.56c-.38 0-.958 0-1.334.377L.333 9.27A1.12 1.12 0 0 0 0 10.07c0 .303.117.587.331.8l6.8 6.798c.213.214.496.332.799.332.302 0 .586-.118.8-.331l8.893-8.895c.381-.38.379-.928.377-1.457zm-1.173.663-8.902 8.893-6.798-6.807 8.884-8.885c.09-.056.412-.056.545-.056l.253.001 5.822-.001c.134 0 .243.11.243.244v5.953c.001.213.002.572-.047.657M13.5 2.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m0 3.375a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25"
      ></Path>
    </G>
    <Defs>
      <ClipPath id="clip0_5777_67282">
        <Path fill="#fff" d="M0 0h18v18H0z"></Path>
      </ClipPath>
    </Defs>
  </Svg>
)

export default AnalyseTaggedHandIcon
