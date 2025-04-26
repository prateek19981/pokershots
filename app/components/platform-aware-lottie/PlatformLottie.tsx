// in ../components/platform-aware-lottie/PlatformLottie.js
import React from 'react';
import { Platform } from 'react-native';
import LottieView from 'lottie-react-native';
// Only import LottieWeb when on web platform
let LottieWeb = null;
if (Platform.OS === 'web') {
  // Dynamic import to prevent 'document' errors on mobile
  LottieWeb = require('lottie-react');
}
const PlatformLottieView = React.forwardRef((props, ref) => {
  if (Platform.OS === 'web' && LottieWeb) {
    // Convert props for web version if needed
    const webProps = {
      ...props,
      animationData: props.source, // lottie-react uses animationData instead of source
      loop: props.loop || false,
      autoplay: props.autoPlay || false,
      style: props.style || {}
    };
    
    return <LottieWeb.default {...webProps} lottieRef={ref} />;
  }
  
  // Use regular LottieView for native platforms
  return <LottieView {...props} ref={ref} />;
});
export default PlatformLottieView;