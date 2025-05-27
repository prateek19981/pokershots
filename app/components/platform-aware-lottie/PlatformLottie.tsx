import React from 'react'
import { Platform } from 'react-native'
import LottieView from 'lottie-react-native'

let LottieWeb = null
if (Platform.OS === 'web') {
  try {
    LottieWeb = require('lottie-react')
  } catch (error) {
    console.warn('Failed to load lottie-react for web:', error)
  }
}

const PlatformLottieView = React.forwardRef((props, ref) => {
  const { source, autoPlay, style, ...otherProps } = props

  if (Platform.OS === 'web' && LottieWeb) {
    const webProps = {
      animationData: source,
      loop: props.loop || false,
      autoplay: autoPlay || false,
      style: style || {},
      ...otherProps
    }

    return <LottieWeb.default {...webProps} lottieRef={ref} />
  }

  return <LottieView source={source} autoPlay={autoPlay} style={style} {...otherProps} ref={ref} />
})

PlatformLottieView.displayName = 'PlatformLottieView'

export default PlatformLottieView
