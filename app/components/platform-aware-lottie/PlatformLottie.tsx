import React from 'react';
import { Platform } from 'react-native';
import LottieView from 'lottie-react-native';

// Only try to import LottieWeb when on web platform
let LottieWeb = null;
if (Platform.OS === 'web') {
  try {
    // Import in a way that won't break mobile bundling
    LottieWeb = require('lottie-react');
  } catch (error) {
    console.warn('Failed to load lottie-react for web:', error);
  }
}

const PlatformLottieView = React.forwardRef((props, ref) => {
  // Extract props that might cause issues when passed directly
  const { source, autoPlay, style, ...otherProps } = props;
  
  if (Platform.OS === 'web' && LottieWeb) {
    // Web version
    const webProps = {
      animationData: source, // lottie-react uses animationData instead of source
      loop: props.loop || false,
      autoplay: autoPlay || false,
      style: style || {},
      ...otherProps
    };
    
    return <LottieWeb.default {...webProps} lottieRef={ref} />;
  }
  
  // Native version - make sure we're passing the correct props
  return (
    <LottieView
      source={source}
      autoPlay={autoPlay}
      style={style}
      {...otherProps}
      ref={ref}
    />
  );
});

// Add display name for debugging
PlatformLottieView.displayName = 'PlatformLottieView';

export default PlatformLottieView;