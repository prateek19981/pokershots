import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
  width?: number
  height?: number
  fill?: string
}

const BookMarkIcon: React.FC<IconProps> = ({ width = 18, height = 18, fill = 'none' }) => (
  <Svg width={width} height={height} viewBox="0 0 16 16" fill={fill}>
    <Path d="M2.79999 4.80157C2.79999 3.29307 2.79999 2.53882 3.26862 2.07019C3.73725 1.60156 4.49149 1.60156 5.99999 1.60156H9.99999C11.5085 1.60156 12.2627 1.60156 12.7314 2.07019C13.2 2.53882 13.2 3.29307 13.2 4.80156V11.5383C13.2 12.8056 13.2 13.4393 12.7902 13.6683C12.3805 13.8972 11.8408 13.5651 10.7614 12.9009L9.6771 12.2336C8.86094 11.7314 8.45286 11.4803 7.99999 11.4803C7.54712 11.4803 7.13904 11.7314 6.32288 12.2336L5.23855 12.9009C4.15918 13.5651 3.6195 13.8972 3.20975 13.6683C2.79999 13.4393 2.79999 12.8056 2.79999 11.5383V4.80157Z" stroke="white" stroke-width="0.888889"/>
    <Path d="M8 4.7998V7.9998" stroke="white" stroke-width="0.888889" stroke-linecap="round"/>
    <Path d="M6.39999 6.40039H9.59999" stroke="white" stroke-width="0.888889" stroke-linecap="round"/>
  </Svg>
)

export default BookMarkIcon
