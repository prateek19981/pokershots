import React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'

interface IconProps extends SvgProps {
  width?: number
  height?: number
  fill?: string
}

const SvgIcon: React.FC<IconProps> = ({ width = 16, height = 16, fill = '#16A365', ...restProps }) => (
  <Svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...restProps}>
    <Path d="M7.21955 5.24871C7.58002 4.67197 8.41998 4.67197 8.78045 5.24872L12.1199 10.5919C12.503 11.2049 12.0623 12 11.3395 12L4.66052 12C3.93765 12 3.49695 11.2049 3.88007 10.5919L7.21955 5.24871Z" fill={fill}/>
  </Svg>
)

export default SvgIcon