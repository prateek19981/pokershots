import { CustomImage, CustomImageSource } from '@baazi-games/poker-shots/components'
import { View, ViewStyle } from 'react-native'
import { Svg, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

interface CircleGradientIconProps {
  width?: number;
  height?: number;
  style?: ViewStyle;
  imageSource?: CustomImageSource; // Profile image URL or local path
  imageStyle?: ViewStyle; // Style for the profile image
}

const CircleGradientIcon: React.FC<CircleGradientIconProps> = ({
  width = 74,
  height = 74,
  style,
  imageSource,
  imageStyle,
}) => {
  return (
    <View style={[{ width, height, position: 'relative', alignItems: 'center', justifyContent: 'center' }, style]}>
      {/* Gradient Circle */}
      <Svg width={width} height={height} viewBox="0 0 74 74" fill="none" style={{ position: 'absolute', left: -8 }}>
        <Path
          d="M73 37C73 17.1177 56.8823 1 37 1C17.1177 1 1 17.1177 1 37C1 56.8823 17.1177 73 37 73C56.8823 73 73 56.8823 73 37Z"
          stroke="url(#paint0_linear)"
          strokeWidth="1.6"
        />
        <Defs>
          <LinearGradient
            id="paint0_linear"
            x1="8.3125"
            y1="11.6875"
            x2="66.304"
            y2="59.752"
            gradientUnits="userSpaceOnUse"
          >
            <Stop stopColor="#161616" />
            <Stop offset="0.510417" stopColor="white" />
            <Stop offset="1" stopColor="#161616" />
          </LinearGradient>
        </Defs>
      </Svg>

      {/* Profile Image */}
      <CustomImage source={imageSource} style={imageStyle} />
    </View>
  );
};


export default CircleGradientIcon